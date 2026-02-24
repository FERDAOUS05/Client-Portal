import { CommonModule } from '@angular/common';
import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
} from '@angular/core';
import { catchError, finalize, of } from 'rxjs';
import {
  ConsumptionService,
  ConsumptionForecast,
} from './consumption.service';

@Component({
  selector: 'app-consumption',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './consumption.component.html',
  styleUrls: ['./consumption.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConsumptionComponent implements OnInit {
  constructor(
    private readonly consumption: ConsumptionService,
    private readonly cdr: ChangeDetectorRef
  ) {}

  loading = false;
  error = '';
  data: ConsumptionForecast | null = null;

  ngOnInit(): void {
    this.refresh();
  }

  refresh(): void {
    this.loading = true;
    this.error = '';
    this.consumption
      .loadForecast()
      .pipe(
        catchError(() => {
          this.error =
            'Could not load the forecast right now. Please try again.';
          return of(null);
        }),
        finalize(() => {
          this.loading = false;
          this.cdr.markForCheck();
        })
      )
      .subscribe((res) => {
        this.data = res;
        this.cdr.markForCheck();
      });
  }
}



