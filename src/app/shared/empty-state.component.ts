import { CommonModule } from '@angular/common';
import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="empty-card">
      <div class="icon">{{ icon }}</div>
      <div>
        <p class="title">{{ title || 'Nothing to show yet' }}</p>
        <p class="muted" *ngIf="description">{{ description }}</p>
      </div>
    </div>
  `,
  styleUrls: ['./empty-state.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmptyStateComponent {
  @Input() icon = '📄';
  @Input() title = 'No data available';
  @Input() description = '';
}



