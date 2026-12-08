import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, ElementRef, OnDestroy, OnInit, inject, input, output, signal } from '@angular/core';
import { SiteImage } from '../../data/site-content';

@Component({
  selector: 'app-gallery-lightbox',
  imports: [NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown)': 'onKeydown($event)',
  },
  templateUrl: './gallery-lightbox.html',
  styleUrl: './gallery-lightbox.scss',
})
export class GalleryLightboxComponent implements OnInit, OnDestroy {
  readonly images = input.required<readonly SiteImage[]>();
  readonly startIndex = input(0);
  readonly closed = output<void>();

  protected readonly activeIndex = signal(0);
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private previousFocus: HTMLElement | null = null;
  private previousBodyOverflow = '';
  private focusTimeout?: number;

  ngOnInit(): void {
    this.activeIndex.set(this.startIndex());
    this.previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    this.previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    this.focusTimeout = window.setTimeout(() => {
      this.element.nativeElement.querySelector<HTMLElement>('.lightbox__close')?.focus();
    });
  }

  ngOnDestroy(): void {
    if (this.focusTimeout !== undefined) {
      window.clearTimeout(this.focusTimeout);
    }
    document.body.style.overflow = this.previousBodyOverflow;
    if (this.previousFocus?.isConnected) {
      this.previousFocus.focus();
    }
  }

  protected close(): void {
    this.closed.emit();
  }

  protected move(direction: -1 | 1): void {
    const count = this.images().length;
    this.activeIndex.update((index) => (index + direction + count) % count);
  }

  protected backdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close();
    }
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      event.preventDefault();
      this.close();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.move(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.move(1);
    } else if (event.key === 'Tab') {
      const focusable = this.element.nativeElement.querySelectorAll<HTMLElement>(
        'button, [href], [tabindex]:not([tabindex="-1"])',
      );
      const first = focusable.item(0);
      const last = focusable.item(focusable.length - 1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  }
}
