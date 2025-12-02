import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
} from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { combineLatest, of, Observable } from 'rxjs';
import {
  catchError,
  debounceTime,
  map,
  startWith,
  tap,
} from 'rxjs/operators';
import {
  Recommendation,
  RecommendationsService,
} from './recommendations.service';
import { LoaderComponent } from '../shared/loader.component';
import { ErrorStateComponent } from '../shared/error-state.component';
import { EmptyStateComponent } from '../shared/empty-state.component';

@Component({
  selector: 'app-recommendations',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    LoaderComponent,
    ErrorStateComponent,
    EmptyStateComponent,
  ],
  templateUrl: './recommendations.component.html',
  styleUrls: ['./recommendations.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RecommendationsComponent implements OnInit {
  constructor(private readonly recService: RecommendationsService) {
    this.filtered$ = combineLatest([
      this.recService.getRecommendations(),
      this.filterControl.valueChanges.pipe(startWith('all'), debounceTime(50)),
    ]).pipe(
      map(([items, filter]) =>
        items.filter((item) =>
          filter === 'all' ? true : item.category === filter
        )
      )
    );
  }

  loading = false;
  error = '';

  filterControl = new FormControl<string>('all', { nonNullable: true });
  filtered$!: Observable<Recommendation[]>;

  categories = ['all', 'Personal Department', 'Support Department', 'Billing', 'Sales', 'Product', 'Other'];
  celebrate = false;

  ngOnInit(): void {
    this.refresh();
  }

  refresh(): void {
    this.loading = true;
    this.error = '';
    this.recService
      .loadRecommendations()
      .pipe(
        tap(() => (this.loading = false)),
        catchError(() => {
          this.error = 'Could not load recommendations. Please try again.';
          this.loading = false;
          return of([]);
        })
      )
      .subscribe();
  }

  markDone(item: Recommendation): void {
    this.recService.markCompleted(item.id);
    this.triggerCelebrate();
  }

  dismiss(item: Recommendation): void {
    this.recService.dismiss(item.id);
  }

  impactText(item: Recommendation): string {
    if (item.impactCost != null && item.impactKwh != null) {
      return `~${item.impactKwh} kWh / ~$${item.impactCost}`;
    }
    if (item.impactKwh != null) {
      return `~${item.impactKwh} kWh`;
    }
    if (item.impactCost != null) {
      return `~$${item.impactCost}`;
    }
    return 'Estimate not available';
  }

  private triggerCelebrate(): void {
    this.celebrate = true;
    setTimeout(() => (this.celebrate = false), 1200);
  }
}

