import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { catchError, delay, tap } from 'rxjs/operators';

export interface ForecastPoint {
  date: string;
  expectedKwh: number;
  lowerKwh: number;
  upperKwh: number;
}

export interface ForecastSummary {
  horizonDays: number;
  avgDailyKwh: number;
  peakDay?: string;
  peakKwh?: number;
  note?: string;
}

export interface ConsumptionForecast {
  summary: ForecastSummary;
  points: ForecastPoint[];
}

@Injectable({ providedIn: 'root' })
export class ConsumptionService {
  private readonly forecast$ = new BehaviorSubject<ConsumptionForecast | null>(
    null
  );

  loadForecast(): Observable<ConsumptionForecast> {
    return of(MOCK_FORECAST).pipe(
      delay(300),
      tap((data) => this.forecast$.next(data)),
      catchError((err) => throwError(() => err))
    );
  }

  getForecast(): Observable<ConsumptionForecast | null> {
    return this.forecast$.asObservable();
  }
}

const MOCK_FORECAST: ConsumptionForecast = {
  summary: {
    horizonDays: 7,
    avgDailyKwh: 18.4,
    peakDay: '2025-01-07',
    peakKwh: 22.1,
    note: 'Slight uptick midweek driven by evening HVAC usage.',
  },
  points: [
    { date: '2025-01-05', expectedKwh: 17.8, lowerKwh: 15.5, upperKwh: 20.1 },
    { date: '2025-01-06', expectedKwh: 18.2, lowerKwh: 15.9, upperKwh: 20.6 },
    { date: '2025-01-07', expectedKwh: 22.1, lowerKwh: 19.4, upperKwh: 24.8 },
    { date: '2025-01-08', expectedKwh: 19.5, lowerKwh: 17.0, upperKwh: 22.0 },
    { date: '2025-01-09', expectedKwh: 18.7, lowerKwh: 16.3, upperKwh: 21.1 },
    { date: '2025-01-10', expectedKwh: 17.9, lowerKwh: 15.6, upperKwh: 20.2 },
    { date: '2025-01-11', expectedKwh: 15.6, lowerKwh: 13.5, upperKwh: 17.7 },
  ],
};



