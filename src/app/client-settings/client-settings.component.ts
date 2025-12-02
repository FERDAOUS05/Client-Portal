import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
} from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { finalize } from 'rxjs';
import {
  ClientSettings,
  ClientSettingsService,
} from './client-settings.service';
import { AuthService } from '../auth/auth.service';

type PreferencesForm = FormGroup<{
  newsletter: FormControl<boolean>;
  notifications: FormControl<boolean>;
  theme: FormControl<ClientSettings['preferences']['theme']>;
}>;

type SettingsForm = FormGroup<{
  name: FormControl<string>;
  email: FormControl<string>;
  phone: FormControl<string>;
  subject: FormControl<string>;
  department: FormControl<string>;
  message: FormControl<string>;
  preferences: PreferencesForm;
}>;

@Component({
  selector: 'app-client-settings',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './client-settings.component.html',
  styleUrls: ['./client-settings.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class ClientSettingsComponent implements OnInit {
  readonly departments = [
    'Personal Department',
    'Support Department',
    'Billing',
    'Sales',
    'Product',
    'Other',
  ];

  constructor(
    private readonly fb: FormBuilder,
    private readonly settingsService: ClientSettingsService,
    private readonly auth: AuthService
  ) {
    this.form = this.buildForm();
  }

  saving = false;
  success = false;
  errorMessage = '';

  readonly form: SettingsForm;

  ngOnInit(): void {
    const saved = this.settingsService.getSettings();
    if (saved) {
      this.form.patchValue(saved);
    }
  }

  private buildForm(): SettingsForm {
    return this.fb.nonNullable.group({
      name: this.fb.nonNullable.control('', [
        Validators.required,
        Validators.maxLength(120),
      ]),
      email: this.fb.nonNullable.control('', [
        Validators.required,
        Validators.email,
        Validators.maxLength(160),
      ]),
      phone: this.fb.nonNullable.control('', [
        Validators.maxLength(30),
        Validators.pattern(/^[0-9+()\-\s]{7,}$/),
      ]),
      subject: this.fb.nonNullable.control('', [
        Validators.required,
        Validators.maxLength(160),
      ]),
      department: this.fb.nonNullable.control('', [Validators.required]),
      message: this.fb.nonNullable.control('', [
        Validators.required,
        Validators.maxLength(1000),
      ]),
      preferences: this.fb.nonNullable.group({
        newsletter: this.fb.nonNullable.control(true),
        notifications: this.fb.nonNullable.control(true),
        theme: this.fb.nonNullable.control(
          'light' as ClientSettings['preferences']['theme']
        ),
      }),
    }) as SettingsForm;
  }

  submit(): void {
    this.success = false;
    this.errorMessage = '';
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving = true;
    const payload = this.form.getRawValue() as ClientSettings;

    this.settingsService
      .saveSettings(payload)
      .pipe(finalize(() => (this.saving = false)))
      .subscribe({
        next: () => {
          this.success = true;
          localStorage.setItem('portal_access', 'true');
          this.auth.grantPortalAccess(payload.email);
        },
        error: () => {
          this.errorMessage =
            'Could not save settings right now. Please try again.';
        },
      });
  }

  resetToSaved(): void {
    const saved = this.settingsService.getSettings();
    if (saved) {
      this.form.reset(saved);
      this.success = false;
      this.errorMessage = '';
    } else {
      this.form.reset({
        name: '',
        email: '',
        phone: '',
        subject: '',
        department: '',
        message: '',
        preferences: {
          newsletter: true,
          notifications: true,
          theme: 'light',
        },
      });
    }
  }

  hasError(control: AbstractControl | null, error: string): boolean {
    if (!control) {
      return false;
    }
    return (
      control.hasError(error) && (control.dirty || control.touched)
    );
  }

  onDepartmentChange(event: Event): void {
    const value = (event.target as HTMLSelectElement | null)?.value ?? 'General';
    this.form.get('department')?.setValue(value);
    this.form.get('department')?.markAsDirty();
  }
}

