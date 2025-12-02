import { Injectable } from '@angular/core';
import { delay, Observable, of, tap } from 'rxjs';

export interface ClientSettings {
  name: string;
  email: string;
  phone: string;
  subject: string;
  department: string;
  message: string;
  preferences: {
    newsletter: boolean;
    notifications: boolean;
    theme: 'light' | 'dark' | 'system';
  };
}

@Injectable({
  providedIn: 'root',
})
export class ClientSettingsService {
  private readonly storageKey = 'client-settings';
  private cache: ClientSettings | null = null;

  getSettings(): ClientSettings | null {
    if (this.cache) {
      return this.cache;
    }

    try {
      if (typeof localStorage === 'undefined') {
        return null;
      }
      const stored = localStorage.getItem(this.storageKey);
      if (!stored) {
        return null;
      }
      this.cache = JSON.parse(stored) as ClientSettings;
      return this.cache;
    } catch {
      return null;
    }
  }

  saveSettings(settings: ClientSettings): Observable<ClientSettings> {
    this.cache = settings;
    this.persist(settings);
    return of(settings).pipe(
      // Small delay to mimic request time and show loader state
      delay(300),
      tap(() => this.persist(settings))
    );
  }

  clearSettings(): void {
    this.cache = null;
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.removeItem(this.storageKey);
      }
    } catch {
      // ignore storage errors
    }
  }

  private persist(settings: ClientSettings): void {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(this.storageKey, JSON.stringify(settings));
      }
    } catch {
      // ignore storage errors
    }
  }
}

