import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnInit,
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { catchError, finalize, of } from 'rxjs';
import { ReportsService, ReportFormat } from './reports.service';
import { DateRangeComponent } from './date-range.component';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, DateRangeComponent],
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReportsComponent implements OnInit {
  private readonly storageKey = 'reports.filters.v1';
  private readonly maxRangeDays = 90;

  constructor(
    private readonly fb: FormBuilder,
    private readonly reports: ReportsService,
    private readonly cdr: ChangeDetectorRef
  ) {
    this.form = this.buildForm();
  }

  form: FormGroup;

  loading = false;
  error = '';
  success = '';

  ngOnInit(): void {
    this.restoreFilters();
  }

  download(): void {
    this.error = '';
    this.success = '';
    const formValue = this.form.value;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { from, to } = formValue;
    if (!from || !to) {
      this.error = 'Please select both start and end dates.';
      return;
    }
    if (new Date(from).getTime() > new Date(to).getTime()) {
      this.error = 'Start date must be before or the same as end date.';
      return;
    }
    const diffMs = new Date(to).getTime() - new Date(from).getTime();
    const diffDays = diffMs / (1000 * 60 * 60 * 24);
    if (diffDays > this.maxRangeDays) {
      this.error = `Please select a range of ${this.maxRangeDays} days or less.`;
      return;
    }
    this.loading = true;
    const { format, grouping } = formValue;
    this.persistFilters();
    this.reports
      .downloadReport({
        from: from!,
        to: to!,
        format: format!,
        grouping: grouping as 'day' | 'week',
        tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
      })
      .pipe(
        catchError(() => {
          this.error = 'Could not generate the report. Please try again.';
          return of(null);
        }),
        finalize(() => {
          this.loading = false;
          this.cdr.markForCheck();
        })
      )
      .subscribe((blob) => {
        if (!blob) return;
        const filename = this.buildFilename(format!);
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.click();
        URL.revokeObjectURL(url);
        this.success = 'Report downloaded.';
        this.cdr.markForCheck();
      });
  }

  private buildFilename(format: ReportFormat): string {
    const ts = new Date().toISOString().replace(/[:.]/g, '-');
    return `energy-report-${ts}.${format}`;
  }

  private buildForm(): FormGroup {
    return this.fb.group({
      from: ['', Validators.required],
      to: ['', Validators.required],
      format: ['csv' as ReportFormat, Validators.required],
      grouping: ['day'],
    });
  }

  private defaultRange(): { from: string; to: string } {
    const toDate = new Date();
    const fromDate = new Date();
    fromDate.setDate(toDate.getDate() - 7);
    const to = toDate.toISOString().slice(0, 10);
    const from = fromDate.toISOString().slice(0, 10);
    return { from, to };
  }

  clearFilters(): void {
    const defaults = this.defaultRange();
    this.form.reset({
      from: defaults.from,
      to: defaults.to,
      format: 'csv',
      grouping: 'day',
    });
    this.success = '';
    this.error = '';
    this.persistFilters();
    this.cdr.markForCheck();
  }

  activeRangeLabel(): string {
    const { from, to } = this.form.value;
    if (!from || !to) return 'No date selected';
    return `${this.prettyDate(from)} – ${this.prettyDate(to)}`;
  }

  activeGroupingLabel(): string {
    return this.form.value.grouping === 'week' ? 'Weekly' : 'Daily';
  }

  activeFormatLabel(): string {
    return (this.form.value.format || 'csv').toUpperCase();
  }

  private prettyDate(value: string): string {
    const d = new Date(value);
    return new Intl.DateTimeFormat('en', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(d);
  }

  private restoreFilters(): void {
    const defaults = this.defaultRange();
    let payload = {
      from: defaults.from,
      to: defaults.to,
      format: 'csv',
      grouping: 'day',
    };
    try {
      const saved = localStorage.getItem(this.storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        payload = { ...payload, ...parsed };
      }
    } catch {
      // ignore malformed storage
    }
    this.form.patchValue(payload, { emitEvent: false });
  }

  private persistFilters(): void {
    const { from, to, format, grouping } = this.form.value;
    try {
      localStorage.setItem(
        this.storageKey,
        JSON.stringify({ from, to, format, grouping })
      );
    } catch {
      // storage may be unavailable; ignore
    }
  }
}

