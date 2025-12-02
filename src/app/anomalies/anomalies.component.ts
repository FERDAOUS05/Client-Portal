import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { catchError, finalize, of } from 'rxjs';
import { Anomaly, AnomaliesService } from './anomalies.service';

@Component({
  selector: 'app-anomalies',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './anomalies.component.html',
  styleUrls: ['./anomalies.component.css'],
})
export class AnomaliesComponent implements OnInit {
  constructor(private readonly anomalies: AnomaliesService) {}

  loading = false;
  error = '';
  items$!: ReturnType<AnomaliesService['list']>;
  celebrate = false;

  ngOnInit(): void {
    this.items$ = this.anomalies.list();
    this.refresh();
  }

  refresh(): void {
    this.loading = true;
    this.error = '';
    this.anomalies
      .load()
      .pipe(
        finalize(() => {
          this.loading = false;
        }),
        catchError(() => {
          this.error = 'Could not load anomalies. Please try again.';
          return of([]);
        })
      )
      .subscribe({
        next: () => {},
        error: () => {},
      });
  }

  acknowledge(item: Anomaly): void {
    this.anomalies.acknowledge(item.id);
    this.triggerCelebrate();
  }

  dismiss(item: Anomaly): void {
    this.anomalies.dismiss(item.id);
  }

  private triggerCelebrate(): void {
    this.celebrate = true;
    setTimeout(() => (this.celebrate = false), 1200);
  }
}

