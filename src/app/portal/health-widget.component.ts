import { CommonModule } from '@angular/common';
import { Component, ChangeDetectionStrategy, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { HealthService, HealthStatus } from './health.service';
import { ErrorStateComponent } from '../shared/error-state.component';

@Component({
  selector: 'app-health-widget',
  standalone: true,
  imports: [CommonModule, ErrorStateComponent],
  templateUrl: './health-widget.component.html',
  styleUrls: ['./health-widget.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HealthWidgetComponent implements OnDestroy {
  state: HealthStatus | null = null;
  loading = true;
  error = '';
  private sub?: Subscription;

  constructor(private readonly health: HealthService) {
    this.startPolling();
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  statusText(): string {
    if (!this.state) return 'Checking...';
    switch (this.state.status) {
      case 'ok':
        return 'All systems operational';
      case 'degraded':
        return 'Service degraded';
      case 'down':
        return 'Service unavailable';
      default:
        return 'Unknown';
    }
  }

  statusClass(): string {
    if (!this.state) return 'neutral';
    return this.state.status;
  }

  retryNow(): void {
    this.loading = true;
    this.error = '';
    this.health.check().subscribe({
      next: (res) => {
        this.state = res;
        this.loading = false;
      },
      error: () => {
        this.error = 'Could not load health status.';
        this.loading = false;
      },
    });
  }

  private startPolling(): void {
    this.sub = this.health.poll(30000).subscribe({
      next: (res) => {
        this.state = res;
        this.loading = false;
        this.error = '';
      },
      error: () => {
        this.error = 'Could not load health status.';
        this.loading = false;
      },
    });
  }
}

