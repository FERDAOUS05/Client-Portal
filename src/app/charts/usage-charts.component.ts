import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnInit,
} from '@angular/core';
import { catchError, finalize, of } from 'rxjs';
import {
  UsageChartsService,
  UsagePoint,
} from './usage-charts.service';

@Component({
  selector: 'app-usage-charts',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './usage-charts.component.html',
  styleUrls: ['./usage-charts.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UsageChartsComponent implements OnInit {
  constructor(
    private readonly usage: UsageChartsService,
    private readonly cdr: ChangeDetectorRef
  ) {}

  readonly MathRef = Math;
  tooltip: { show: boolean; x: number; y: number; label: string } = {
    show: false,
    x: 0,
    y: 0,
    label: '',
  };
  loading = false;
  error = '';
  points: UsagePoint[] = [];
  pathD = '';
  selectedIndex = 0;
  stats = { min: 0, max: 0, avg: 0 };
  grouping: 'day' | 'month' = 'month';
  from = '';
  to = '';
  readonly datePipeFormat = { day: 'MMM d', month: 'MMM yyyy' };

  ngOnInit(): void {
    this.refresh();
  }

  refresh(): void {
    this.loading = true;
    this.error = '';
    this.usage
      .loadUsage(this.grouping, this.from || undefined, this.to || undefined)
      .pipe(
        catchError(() => {
          this.error = 'Could not load usage data. Please try again.';
          return of([]);
        }),
        finalize(() => {
          this.loading = false;
          this.cdr.markForCheck();
        })
      )
      .subscribe((points) => {
        this.points = points;
        this.selectedIndex = Math.max(0, points.length - 1);
        this.recompute();
        this.cdr.markForCheck();
      });
  }

  selectPoint(i: number): void {
    this.selectedIndex = i;
    this.cdr.markForCheck();
  }

  private recompute(): void {
    if (!this.points.length) {
      this.pathD = '';
      this.stats = { min: 0, max: 0, avg: 0 };
      return;
    }
    const ys = this.points.map((p) => p.kwh);
    const min = Math.min(...ys);
    const max = Math.max(...ys);
    const avg = Number(
      (ys.reduce((a, b) => a + b, 0) / ys.length).toFixed(1)
    );
    this.stats = { min, max, avg };
    this.pathD = this.buildPath(min, max);
  }

  private buildPath(min: number, max: number): string {
    const width = 100;
    const height = 60;
    const padX = 4;
    const padY = 6;
    const span = Math.max(max - min, 1);
    const step = (width - padX * 2) / Math.max(this.points.length - 1, 1);
    const coords = this.points.map((p, i) => {
      const x = padX + i * step;
      const y =
        height -
        padY -
        ((p.kwh - min) / span) * (height - padY * 2);
      return { x, y };
    });
    return coords
      .map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x} ${c.y}`)
      .join(' ');
  }
}

