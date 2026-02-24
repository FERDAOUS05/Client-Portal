import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-error-state',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="err-card">
      <div class="err-content">
        <div class="dot"></div>
        <div>
          <p class="title">{{ title || 'Something went wrong' }}</p>
          <p class="detail" *ngIf="detail">{{ detail }}</p>
        </div>
      </div>
      <button *ngIf="showRetry" type="button" class="retry" (click)="retry.emit()">
        Retry
      </button>
    </div>
  `,
  styleUrls: ['./error-state.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ErrorStateComponent {
  @Input() title = 'Could not load data';
  @Input() detail = '';
  @Input() showRetry = false;
  @Output() retry = new EventEmitter<void>();
}



