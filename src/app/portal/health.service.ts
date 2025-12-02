import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Observable, of, timer } from 'rxjs';
import { map, switchMap, catchError } from 'rxjs/operators';

export interface HealthStatus {
  status: 'ok' | 'degraded' | 'down';
  message: string;
  checkedAt: number;
  latencyMs?: number;
}

@Injectable({ providedIn: 'root' })
export class HealthService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  // Mock health check; replace with real HTTP call when ready.
  check(): Observable<HealthStatus> {
    if (!this.isBrowser) {
      return of({
        status: 'ok',
        message: 'Healthy (ssr)',
        checkedAt: Date.now(),
      });
    }
    const start = performance.now();
    return of(true).pipe(
      map(() => {
        const latency = Math.round(performance.now() - start);
        return {
          status: 'ok' as const,
          message: 'All systems operational',
          checkedAt: Date.now(),
          latencyMs: latency,
        };
      }),
      catchError(() =>
        of({
          status: 'down' as const,
          message: 'Service unreachable',
          checkedAt: Date.now(),
        })
      )
    );
  }

  poll(intervalMs = 30000): Observable<HealthStatus> {
    if (!this.isBrowser) {
      return this.check();
    }
    return timer(0, intervalMs).pipe(switchMap(() => this.check()));
  }
}

