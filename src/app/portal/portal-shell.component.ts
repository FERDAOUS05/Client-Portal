import { CommonModule } from '@angular/common';
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-portal-shell',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './portal-shell.component.html',
  styleUrls: ['./portal-shell.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PortalShellComponent {
  sidebarLinks = [
    { label: 'Overview', icon: '📊', route: '/portal/overview', exact: true },
    { label: 'Recommendations', icon: '✅', route: '/recommendations', exact: false },
    { label: 'Anomalies', icon: '⚠️', route: '/anomalies', exact: false },
    { label: 'Charts', icon: '📈', route: '/charts', exact: false },
    { label: 'Reports', icon: '📄', route: '/reports', exact: false },
    { label: 'Documents', icon: '📂', route: '/documents', exact: false },
    { label: 'Settings', icon: '⚙️', route: '/settings', exact: false },
  ];

  constructor(
    private readonly auth: AuthService,
    private readonly router: Router
  ) {}

  logout(): void {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }
}

