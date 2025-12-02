import { CommonModule } from '@angular/common';
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { HealthWidgetComponent } from './health-widget.component';

@Component({
  selector: 'app-portal-overview',
  standalone: true,
  imports: [CommonModule, HealthWidgetComponent],
  template: `
    <div class="content-wrap">
      <section class="hero fade-in">
        <span class="pill">Overview</span>
        <h2>Welcome back</h2>
        <p class="muted">At-a-glance: usage, alerts, actions.</p>
      </section>

      <section class="overview-grid fade-in">
        <div class="stat-card">
          <div class="icon-bubble">!</div>
          <div>
            <p class="label">Open anomalies</p>
            <p class="value">4</p>
            <p class="sub">Review & acknowledge</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="icon-bubble success">✓</div>
          <div>
            <p class="label">Recommendations</p>
            <p class="value">7</p>
            <p class="sub">2 high impact</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="icon-bubble info">⚡</div>
          <div>
            <p class="label">This week kWh</p>
            <p class="value">812</p>
            <p class="sub">+3% vs last week</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="icon-bubble neutral">⏱</div>
          <div>
            <p class="label">Last report</p>
            <p class="value">2 days ago</p>
            <p class="sub">CSV • Weekly</p>
          </div>
        </div>
      </section>

      <section class="card fade-in two-col">
        <article class="col">
          <h3>Shortcuts</h3>
          <div class="chips">
            <span class="chip">Generate report</span>
            <span class="chip">Review anomalies</span>
            <span class="chip">Apply recos</span>
            <span class="chip">Download docs</span>
          </div>
        </article>
        <article class="col">
          <h3>Recent activity</h3>
          <div class="chips">
            <span class="chip muted-chip">CSV downloaded</span>
            <span class="chip muted-chip">3 anomalies</span>
            <span class="chip muted-chip">2 recos done</span>
            <span class="chip muted-chip">Chart refreshed</span>
          </div>
        </article>
      </section>

      <section class="card fade-in">
        <app-health-widget></app-health-widget>
      </section>
    </div>
  `,
  styleUrls: ['./portal-overview.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PortalOverviewComponent {}

