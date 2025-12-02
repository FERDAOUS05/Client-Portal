import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
} from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { finalize, Observable } from 'rxjs';
import {
  DocumentsService,
  StoredDocument,
} from './documents.service';

@Component({
  selector: 'app-documents',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './documents.component.html',
  styleUrls: ['./documents.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DocumentsComponent {
  documents$!: Observable<StoredDocument[]>;
  busy = false;
  error = '';
  success = '';
  selectedFileName = '';
  private selectedFile: File | null = null;

  constructor(
    private readonly docs: DocumentsService,
    private readonly cdr: ChangeDetectorRef
  ) {
    this.documents$ = this.docs.documents$;
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    this.selectedFile = file;
    this.selectedFileName = file?.name ?? '';
    this.error = '';
    this.success = '';
    this.cdr.markForCheck();
  }

  upload(): void {
    this.error = '';
    this.success = '';
    if (!this.selectedFile) {
      this.error = 'Please choose a file to upload.';
      return;
    }
    this.busy = true;
    this.docs
      .upload(this.selectedFile)
      .pipe(
        finalize(() => {
          this.busy = false;
          this.cdr.markForCheck();
        })
      )
      .subscribe({
        next: () => {
          this.success = 'File uploaded.';
          this.selectedFile = null;
          this.selectedFileName = '';
        },
        error: (err) => {
          this.error = err?.message || 'Upload failed.';
        },
      });
  }

  download(doc: StoredDocument): void {
    this.error = '';
    this.docs.download(doc.id).subscribe({
      next: (blob) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = doc.name;
        a.click();
        URL.revokeObjectURL(url);
      },
      error: (err) => {
        this.error = err?.message || 'Download failed.';
        this.cdr.markForCheck();
      },
    });
  }

  remove(doc: StoredDocument): void {
    this.error = '';
    this.success = '';
    this.busy = true;
    this.docs
      .remove(doc.id)
      .pipe(
        finalize(() => {
          this.busy = false;
          this.cdr.markForCheck();
        })
      )
      .subscribe({
        next: () => {
          this.success = 'File removed.';
        },
        error: (err) => {
          this.error = err?.message || 'Remove failed.';
        },
      });
  }

  trackById(_: number, doc: StoredDocument): string {
    return doc.id;
  }

  prettySize(bytes: number): string {
    if (bytes >= 1_000_000) return `${(bytes / 1_000_000).toFixed(2)} MB`;
    if (bytes >= 1_000) return `${(bytes / 1_000).toFixed(1)} KB`;
    return `${bytes} B`;
  }
}

