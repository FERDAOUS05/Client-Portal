import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import {
  ControlContainer,
  FormGroupDirective,
  ReactiveFormsModule,
} from '@angular/forms';

@Component({
  selector: 'app-date-range',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  viewProviders: [{ provide: ControlContainer, useExisting: FormGroupDirective }],
  template: `
    <div class="range-grid">
      <label class="field">
        <span>From</span>
        <input type="date" [formControlName]="fromControl" aria-label="From date" />
      </label>
      <label class="field">
        <span>To</span>
        <input type="date" [formControlName]="toControl" aria-label="To date" />
      </label>
    </div>
  `,
  styleUrls: ['./date-range.component.css'],
})
export class DateRangeComponent {
  @Input({ required: true }) fromControl = 'from';
  @Input({ required: true }) toControl = 'to';
}

