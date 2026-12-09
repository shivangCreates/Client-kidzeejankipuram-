import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Component, HostListener, OnDestroy, OnInit, PLATFORM_ID, inject, input, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter, Subscription } from 'rxjs';

@Component({
  selector: 'app-admission-popup',
  templateUrl: './admission-popup.html',
  styleUrl: './admission-popup.scss',
})
export class AdmissionPopupComponent implements OnInit, OnDestroy {
  readonly menuOpen = input(false);
  protected readonly isOpen = signal(false);
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly router = inject(Router);
  private navigationSubscription?: Subscription;
  private showTimeout?: number;
  private focusTimeout?: number;
  private previousFocus: HTMLElement | null = null;
  private previousBodyOverflow = '';

  ngOnInit(): void {
    if (!this.isBrowser) {
      return;
    }

    this.scheduleOnHome(this.router.url);
    this.navigationSubscription = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => this.scheduleOnHome(event.urlAfterRedirects));
  }

  ngOnDestroy(): void {
    this.navigationSubscription?.unsubscribe();
    this.clearShowTimeout();
    this.clearFocusTimeout();
    if (this.isOpen()) {
      this.restorePageState();
    }
  }

  protected close(): void {
    if (!this.isOpen()) {
      return;
    }

    this.isOpen.set(false);
    this.restorePageState();
  }

  protected enquire(): void {
    this.close();
    this.document.getElementById('inquiry')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  protected backdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close();
    }
  }

  @HostListener('document:keydown', ['$event'])
  protected handleKeydown(event: KeyboardEvent): void {
    if (!this.isOpen()) {
      return;
    }

    if (event.key === 'Escape') {
      event.preventDefault();
      this.close();
      return;
    }

    if (event.key !== 'Tab') {
      return;
    }

    const dialog = this.document.querySelector<HTMLElement>('.admission-popup__card');
    const focusable = this.document.querySelectorAll<HTMLElement>(
      '.admission-popup__card button, .admission-popup__card a[href], .admission-popup__card [tabindex]:not([tabindex="-1"])',
    );
    const first = focusable.item(0);
    const last = focusable.item(focusable.length - 1);

    if (this.document.activeElement === dialog) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    } else if (event.shiftKey && this.document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && this.document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  private scheduleOnHome(url: string): void {
    this.clearShowTimeout();

    if (url.split(/[?#]/, 1)[0] !== '/' || sessionStorage.getItem('kidzee_popup_seen')) {
      if (this.isOpen()) {
        this.close();
      }
      return;
    }

    this.showTimeout = window.setTimeout(() => this.open(), 3000);
  }

  private open(): void {
    if (sessionStorage.getItem('kidzee_popup_seen') || this.router.url.split(/[?#]/, 1)[0] !== '/') {
      return;
    }

    if (this.menuOpen() || this.isInquiryVisible()) {
      this.showTimeout = window.setTimeout(() => this.open(), 1000);
      return;
    }

    this.previousFocus = this.document.activeElement instanceof HTMLElement ? this.document.activeElement : null;
    this.previousBodyOverflow = this.document.body.style.overflow;
    this.document.body.style.overflow = 'hidden';
    sessionStorage.setItem('kidzee_popup_seen', 'true');
    this.isOpen.set(true);
    this.clearFocusTimeout();
    this.focusTimeout = window.setTimeout(() => {
      this.document.querySelector<HTMLElement>('.admission-popup__card')?.focus();
    });
  }

  private isInquiryVisible(): boolean {
    const inquiry = this.document.getElementById('inquiry');
    if (!inquiry) {
      return false;
    }
    if (inquiry.querySelector('app-inquiry-form')?.contains(this.document.activeElement)) {
      return true;
    }
    const bounds = inquiry.getBoundingClientRect();
    return bounds.top < window.innerHeight && bounds.bottom > 0;
  }

  private restorePageState(): void {
    this.document.body.style.overflow = this.previousBodyOverflow;
    this.clearFocusTimeout();
    if (this.previousFocus?.isConnected) {
      this.previousFocus.focus();
    }
    this.previousFocus = null;
  }

  private clearShowTimeout(): void {
    if (this.showTimeout !== undefined) {
      window.clearTimeout(this.showTimeout);
      this.showTimeout = undefined;
    }
  }

  private clearFocusTimeout(): void {
    if (this.focusTimeout !== undefined) {
      window.clearTimeout(this.focusTimeout);
      this.focusTimeout = undefined;
    }
  }
}
