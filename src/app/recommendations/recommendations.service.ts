import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { delay, tap, catchError } from 'rxjs/operators';

export interface Recommendation {
  id: string;
  title: string;
  summary: string;
  impactKwh?: number;
  impactCost?: number;
  effort: 'low' | 'medium' | 'high';
  confidence: 'low' | 'medium' | 'high';
  category: string;
  tags?: string[];
  ctaLabel?: string;
  ctaLink?: string;
  dismissed?: boolean;
  completed?: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class RecommendationsService {
  private readonly items$ = new BehaviorSubject<Recommendation[]>([]);

  loadRecommendations(): Observable<Recommendation[]> {
    return of(MOCK_RECOMMENDATIONS).pipe(
      delay(400),
      tap((items) => this.items$.next(items)),
      catchError((err) => throwError(() => err))
    );
  }

  getRecommendations(): Observable<Recommendation[]> {
    return this.items$.asObservable();
  }

  markCompleted(id: string): void {
    this.items$.next(
      this.items$.value.map((item) =>
        item.id === id ? { ...item, completed: true } : item
      )
    );
  }

  dismiss(id: string): void {
    this.items$.next(
      this.items$.value.map((item) =>
        item.id === id ? { ...item, dismissed: true } : item
      )
    );
  }
}

const MOCK_RECOMMENDATIONS: Recommendation[] = [
  {
    id: 'rec-1',
    title: 'Lower HVAC setpoint by 1°C',
    summary:
      'Reduce cooling by 1°C during peak hours to save energy without impacting comfort significantly.',
    impactKwh: 45,
    impactCost: 12,
    effort: 'low',
    confidence: 'high',
    category: 'HVAC',
    tags: ['comfort', 'schedule'],
  },
  {
    id: 'rec-2',
    title: 'Schedule water heater to off-peak hours',
    summary:
      'Shift water heating cycles to off-peak times to benefit from lower tariffs.',
    impactKwh: 30,
    impactCost: 9,
    effort: 'medium',
    confidence: 'medium',
    category: 'Water Heating',
    tags: ['tariff', 'scheduling'],
  },
  {
    id: 'rec-3',
    title: 'Replace halogen bulbs with LED',
    summary:
      'Swap remaining halogen bulbs for LED equivalents to cut lighting energy use.',
    impactKwh: 60,
    impactCost: 18,
    effort: 'high',
    confidence: 'medium',
    category: 'Lighting',
    tags: ['retrofit', 'hardware'],
  },
];



