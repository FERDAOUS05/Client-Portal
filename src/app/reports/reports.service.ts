import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export type ReportFormat = 'csv' | 'pdf';

export interface ReportRequest {
  from: string; // ISO date
  to: string;   // ISO date
  format: ReportFormat;
  tz?: string;
  grouping?: 'day' | 'week';
}

@Injectable({ providedIn: 'root' })
export class ReportsService {
  downloadReport(req: ReportRequest): Observable<Blob> {
    // Mock: return a tiny CSV blob; in real use, call HTTP endpoint with query params.
    const query = this.buildQuery(req);
    const content = `# mock report\n# query: ${query}\n\ndate,usage_kwh\n${req.from},12.3\n${req.to},15.4\n`;
    const blob = new Blob([content], { type: 'text/csv' });
    return of(blob).pipe(delay(300));
  }

  private buildQuery(req: ReportRequest): string {
    const params = new URLSearchParams();
    params.set('from', req.from);
    params.set('to', req.to);
    params.set('format', req.format);
    if (req.grouping) params.set('grouping', req.grouping);
    if (req.tz) params.set('tz', req.tz);
    return params.toString();
  }
}

