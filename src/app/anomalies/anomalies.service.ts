import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { catchError, delay, tap } from 'rxjs/operators';

export interface Anomaly {
  id: string;
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high';
  detectedAt: string;
  period: string;
  expected: string;
  actual: string;
  status: 'new' | 'ack' | 'dismissed';
}

@Injectable({ providedIn: 'root' })
export class AnomaliesService {
  private readonly anomalies$ = new BehaviorSubject<Anomaly[]>(MOCK_ANOMALIES);

  load(): Observable<Anomaly[]> {
    return of(MOCK_ANOMALIES).pipe(tap((items) => this.anomalies$.next(items)));
  }

  list(): Observable<Anomaly[]> {
    return this.anomalies$.asObservable();
  }

  acknowledge(id: string): void {
    this.anomalies$.next(
      this.anomalies$.value.map((a) =>
        a.id === id ? { ...a, status: 'ack' } : a
      )
    );
  }

  dismiss(id: string): void {
    this.anomalies$.next(
      this.anomalies$.value.map((a) =>
        a.id === id ? { ...a, status: 'dismissed' } : a
      )
    );
  }
}

const MOCK_ANOMALIES: Anomaly[] = [
  {
    id: 'an-1',
    title: 'Evening usage spike vs baseline',
    description: 'Usage between 6-8pm is 45% higher than your typical weekday.',
    severity: 'high',
    detectedAt: '2025-01-05T18:10:00Z',
    period: 'Today 6-8pm',
    expected: '~2.2 kWh',
    actual: '~3.2 kWh',
    status: 'new',
  },
  {
    id: 'an-2',
    title: 'Overnight standby higher than usual',
    description:
      'Baseline standby load increased compared to last week averages.',
    severity: 'medium',
    detectedAt: '2025-01-04T23:50:00Z',
    period: 'Yesterday 11pm-5am',
    expected: '~0.8 kWh',
    actual: '~1.2 kWh',
    status: 'new',
  },
];

