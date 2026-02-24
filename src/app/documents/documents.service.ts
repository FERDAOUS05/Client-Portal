import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, defer, from, map, throwError } from 'rxjs';

export interface StoredDocument {
  id: string;
  name: string;
  size: number;
  type: string;
  uploadedAt: string;
  dataUrl: string;
}

@Injectable({ providedIn: 'root' })
export class DocumentsService {
  private readonly storageKey = 'documents_v1';
  private readonly allowedTypes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'text/csv',
    'image/png',
    'image/jpeg',
  ];
  private readonly maxSizeBytes = 5 * 1024 * 1024; // 5 MB
  private readonly authTokenKey = 'auth_token';
  private readonly authTokenFallback = 'demo-token';

  private readonly store = new BehaviorSubject<StoredDocument[]>([]);
  readonly documents$ = this.store.asObservable();

  constructor() {
    this.store.next(this.loadFromStorage());
  }

  upload(file: File): Observable<StoredDocument> {
    return defer(() => {
      this.ensureAuth();
      const validationError = this.validateFile(file);
      if (validationError) {
        return throwError(() => new Error(validationError));
      }
      return from(this.fileToDataUrl(file)).pipe(
        map((dataUrl) => {
          const next: StoredDocument = {
            id: crypto.randomUUID(),
            name: file.name,
            size: file.size,
            type: file.type || 'application/octet-stream',
            uploadedAt: new Date().toISOString(),
            dataUrl,
          };
          const updated = [...this.store.value, next];
          this.store.next(updated);
          this.persist(updated);
          return next;
        })
      );
    });
  }

  download(id: string): Observable<Blob> {
    return defer(() => {
      this.ensureAuth();
      const doc = this.store.value.find((d) => d.id === id);
      if (!doc) {
        return throwError(() => new Error('File not found'));
      }
      return from(fetch(doc.dataUrl).then((res) => res.blob()));
    });
  }

  remove(id: string): Observable<void> {
    return defer(() => {
      this.ensureAuth();
      const updated = this.store.value.filter((d) => d.id !== id);
      this.store.next(updated);
      this.persist(updated);
      return from(Promise.resolve());
    });
  }

  private validateFile(file: File): string | null {
    if (!file) {
      return 'No file selected.';
    }
    if (file.size > this.maxSizeBytes) {
      return `File is too large. Max ${Math.round(this.maxSizeBytes / 1024 / 1024)} MB.`;
    }
    if (file.type && !this.allowedTypes.includes(file.type)) {
      return 'File type not allowed.';
    }
    return null;
  }

  private async fileToDataUrl(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = () => reject(new Error('Could not read file'));
      reader.readAsDataURL(file);
    });
  }

  private loadFromStorage(): StoredDocument[] {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as StoredDocument[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private persist(data: StoredDocument[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(data));
  }

  private ensureAuth(): void {
    const token = localStorage.getItem(this.authTokenKey);
    if (!token) {
      localStorage.setItem(this.authTokenKey, this.authTokenFallback);
    }
  }
}



