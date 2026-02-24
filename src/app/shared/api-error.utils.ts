import { HttpErrorResponse } from '@angular/common/http';

export interface ParsedProblemDetails {
  title: string;
  detail: string;
  status?: number;
}

export function parseProblemDetails(error: unknown): ParsedProblemDetails {
  if (error instanceof HttpErrorResponse) {
    const body: any = error.error || {};
    return {
      title: body.title || `Request failed (${error.status})`,
      detail: body.detail || error.message || 'An error occurred',
      status: error.status,
    };
  }
  return {
    title: 'Request failed',
    detail: (error as any)?.message || 'An error occurred',
  };
}



