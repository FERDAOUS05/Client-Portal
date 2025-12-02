import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, tap } from 'rxjs/operators';

interface SessionState {
  token: string | null;
  userEmail: string | null;
  expiresAt: number | null;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly tokenKey = 'auth_token';
  private readonly expKey = 'auth_token_exp';
  private readonly userKey = 'auth_user';
  private readonly ttlMs = 30 * 60 * 1000; // 30 minutes

  private readonly state$ = new BehaviorSubject<SessionState>(this.readFromStorage());
  readonly session$ = this.state$.asObservable();

  login(email: string, password: string): Observable<boolean> {
    // Replace this mock with a real HTTP call when backend is ready.
    return of(true).pipe(
      delay(200),
      tap(() => {
        const token = crypto.randomUUID();
        this.persist({
          token,
          userEmail: email,
          expiresAt: Date.now() + this.ttlMs,
        });
      })
    );
  }

  grantPortalAccess(email: string | null): void {
    if (!this.isBrowser) return;
    const token = crypto.randomUUID();
    this.persist({
      token,
      userEmail: email ?? 'portal-user',
      expiresAt: Date.now() + this.ttlMs,
    });
  }

  logout(): void {
    if (!this.isBrowser) return;
    sessionStorage.removeItem(this.tokenKey);
    sessionStorage.removeItem(this.expKey);
    sessionStorage.removeItem(this.userKey);
    this.state$.next({ token: null, userEmail: null, expiresAt: null });
  }

  isAuthenticated(): boolean {
    const state = this.state$.value;
    if (!state.token || !state.expiresAt) {
      return false;
    }
    if (Date.now() > state.expiresAt) {
      this.logout();
      return false;
    }
    return true;
  }

  get token(): string | null {
    const state = this.state$.value;
    if (!state.token || !state.expiresAt || Date.now() > state.expiresAt) {
      return null;
    }
    return state.token;
  }

  private persist(next: SessionState): void {
    if (!this.isBrowser) {
      this.state$.next(next);
      return;
    }
    sessionStorage.setItem(this.tokenKey, next.token ?? '');
    sessionStorage.setItem(this.expKey, next.expiresAt?.toString() ?? '');
    sessionStorage.setItem(this.userKey, next.userEmail ?? '');
    this.state$.next(next);
  }

  private readFromStorage(): SessionState {
    if (!this.isBrowser) {
      return { token: null, userEmail: null, expiresAt: null };
    }
    const token = sessionStorage.getItem(this.tokenKey);
    const expRaw = sessionStorage.getItem(this.expKey);
    const userEmail = sessionStorage.getItem(this.userKey);
    const expiresAt = expRaw ? Number(expRaw) : null;
    if (!token || !expiresAt || Date.now() > expiresAt) {
      return { token: null, userEmail: null, expiresAt: null };
    }
    return { token, userEmail, expiresAt };
  }
}

