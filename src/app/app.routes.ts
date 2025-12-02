import { Routes } from '@angular/router';
import { portalAccessGuard } from './portal/portal-access.guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'login',
  },
  {
    path: 'recommendations',
    loadComponent: () =>
      import('./recommendations/recommendations.component').then(
        (m) => m.RecommendationsComponent
      ),
  },
  {
    path: 'anomalies',
    loadComponent: () =>
      import('./anomalies/anomalies.component').then(
        (m) => m.AnomaliesComponent
      ),
  },
  {
    path: 'settings',
    loadComponent: () =>
      import('./client-settings/client-settings.component').then(
        (m) => m.ClientSettingsComponent
      ),
  },
  {
    path: 'consumption',
    loadComponent: () =>
      import('./consumption/consumption.component').then(
        (m) => m.ConsumptionComponent
      ),
  },
  {
    path: 'reports',
    loadComponent: () =>
      import('./reports/reports.component').then(
        (m) => m.ReportsComponent
      ),
  },
  {
    path: 'charts',
    loadComponent: () =>
      import('./charts/usage-charts.component').then(
        (m) => m.UsageChartsComponent
      ),
  },
  {
    path: 'documents',
    loadComponent: () =>
      import('./documents/documents.component').then(
        (m) => m.DocumentsComponent
      ),
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./auth/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'portal',
    loadComponent: () =>
      import('./portal/portal-shell.component').then(
        (m) => m.PortalShellComponent
      ),
    canActivate: [portalAccessGuard],
    children: [
      {
        path: '',
        redirectTo: 'overview',
        pathMatch: 'full',
      },
      {
        path: 'overview',
        loadComponent: () =>
          import('./portal/portal-overview.component').then(
            (m) => m.PortalOverviewComponent
          ),
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
