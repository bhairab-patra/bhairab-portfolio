import {
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  ViewChild,
  effect,
  inject,
  signal,
} from '@angular/core';
import { ResumeModalService } from '../../services/resume-modal.service';
import { PROFILE } from '../../data/portfolio-data';

const PDF_URL = 'assets/resume.pdf';
const DOWNLOAD_FILENAME = 'Bhairab-Patra-Resume.pdf';

@Component({
  selector: 'app-resume-modal',
  standalone: true,
  imports: [],
  templateUrl: './resume-modal.component.html',
  styleUrl: './resume-modal.component.scss',
})
export class ResumeModalComponent implements OnDestroy {
  private readonly modalService = inject(ResumeModalService);

  readonly isOpen = this.modalService.isOpen;
  readonly isLoading = signal(true);
  readonly error = signal(false);
  readonly isDownloading = signal(false);

  @ViewChild('viewer', { static: false }) viewerRef?: ElementRef<HTMLDivElement>;

  private renderedFor = false;
  private previousOverflow = '';
  private pdfDoc: import('pdfjs-dist').PDFDocumentProxy | null = null;

  constructor() {
    effect(() => {
      if (this.isOpen()) {
        this.lockScroll();
        if (!this.renderedFor) {
          this.renderedFor = true;
          queueMicrotask(() => this.renderPdf());
        }
      } else {
        this.unlockScroll();
      }
    });
  }

  ngOnDestroy(): void {
    this.unlockScroll();
    this.pdfDoc?.destroy();
  }

  close(): void {
    this.modalService.close();
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close();
    }
  }

  @HostListener('document:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if (!this.isOpen()) return;

    if (event.key === 'Escape') {
      this.close();
      return;
    }

    // Best-effort deterrent for the common "save the raw file" shortcuts.
    const key = event.key.toLowerCase();
    if ((event.ctrlKey || event.metaKey) && (key === 's' || key === 'p')) {
      event.preventDefault();
    }
  }

  preventContextMenu(event: MouseEvent): void {
    event.preventDefault();
  }

  async download(): Promise<void> {
    this.isDownloading.set(true);
    try {
      const response = await fetch(PDF_URL);
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);

      const anchor = document.createElement('a');
      anchor.href = objectUrl;
      anchor.download = DOWNLOAD_FILENAME;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();

      URL.revokeObjectURL(objectUrl);
    } finally {
      this.isDownloading.set(false);
    }
  }

  private async renderPdf(): Promise<void> {
    this.isLoading.set(true);
    this.error.set(false);

    try {
      const pdfjsLib = await import('pdfjs-dist');
      pdfjsLib.GlobalWorkerOptions.workerSrc = 'pdf.worker.min.mjs';

      const doc = await pdfjsLib.getDocument(PDF_URL).promise;
      this.pdfDoc = doc;

      const container = this.viewerRef?.nativeElement;
      if (!container) return;
      container.innerHTML = '';

      for (let pageNum = 1; pageNum <= doc.numPages; pageNum++) {
        const page = await doc.getPage(pageNum);
        const scale = Math.min(2, (container.clientWidth || 800) / page.getViewport({ scale: 1 }).width);
        const viewport = page.getViewport({ scale: Math.max(scale, 1) });

        const canvas = document.createElement('canvas');
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        canvas.className = 'resume-page';

        const context = canvas.getContext('2d');
        if (!context) continue;

        await page.render({ canvasContext: context, viewport }).promise;
        container.appendChild(canvas);
      }
    } catch {
      this.error.set(true);
    } finally {
      this.isLoading.set(false);
    }
  }

  private lockScroll(): void {
    this.previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  }

  private unlockScroll(): void {
    document.body.style.overflow = this.previousOverflow;
  }

  readonly profile = PROFILE;
}
