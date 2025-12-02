import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';

export const portalAccessGuard = () => {
  const auth = inject(AuthService);
  const isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  // Skip guarding during SSR and allow access in browser for now.
  if (!isBrowser) return true;
  return true;
};

