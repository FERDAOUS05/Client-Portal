import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface UsagePoint {
  date: string; // ISO date
  kwh: number;
}

type Grouping = 'day' | 'month';

@Injectable({ providedIn: 'root' })
export class UsageChartsService {
  loadUsage(grouping: Grouping, from?: string, to?: string): Observable<UsagePoint[]> {
    const data = grouping === 'day' ? MOCK_DAILY : MOCK_MONTHLY;
    const filtered = this.filterRange(data, from, to);
    return of(filtered).pipe(delay(150));
  }

  private filterRange(points: UsagePoint[], from?: string, to?: string): UsagePoint[] {
    if (!from && !to) return points;
    const fromTs = from ? new Date(from).getTime() : -Infinity;
    const toTs = to ? new Date(to).getTime() : Infinity;
    return points.filter((p) => {
      const ts = new Date(p.date).getTime();
      return ts >= fromTs && ts <= toTs;
    });
  }
}

const MOCK_MONTHLY: UsagePoint[] = [
  { date: '2024-12-01', kwh: 420 },
  { date: '2025-01-01', kwh: 460 },
  { date: '2025-02-01', kwh: 440 },
  { date: '2025-03-01', kwh: 510 },
  { date: '2025-04-01', kwh: 485 },
  { date: '2025-05-01', kwh: 530 },
  { date: '2025-06-01', kwh: 570 },
  { date: '2025-07-01', kwh: 620 },
  { date: '2025-08-01', kwh: 610 },
  { date: '2025-09-01', kwh: 540 },
  { date: '2025-10-01', kwh: 500 },
  { date: '2025-11-01', kwh: 460 },
];

const MOCK_DAILY: UsagePoint[] = [
  { date: '2025-01-01', kwh: 17.8 },
  { date: '2025-01-02', kwh: 18.6 },
  { date: '2025-01-03', kwh: 16.9 },
  { date: '2025-01-04', kwh: 19.2 },
  { date: '2025-01-05', kwh: 20.5 },
  { date: '2025-01-06', kwh: 18.9 },
  { date: '2025-01-07', kwh: 21.3 },
  { date: '2025-01-08', kwh: 20.1 },
  { date: '2025-01-09', kwh: 19.4 },
  { date: '2025-01-10', kwh: 18.2 },
  { date: '2025-01-11', kwh: 17.5 },
  { date: '2025-01-12', kwh: 16.8 },
  { date: '2025-01-13', kwh: 18.0 },
  { date: '2025-01-14', kwh: 19.7 },
];

