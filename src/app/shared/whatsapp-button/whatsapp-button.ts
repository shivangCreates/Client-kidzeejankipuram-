import { isPlatformBrowser } from '@angular/common';
import { Component, OnDestroy, AfterViewInit, PLATFORM_ID, inject, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter, Subscription } from 'rxjs';
import { siteContent } from '../../data/site-content';

@Component({
  selector: 'app-whatsapp-button',
  templateUrl: './whatsapp-button.html',
  styleUrl: './whatsapp-button.scss',
})
export class WhatsappButtonComponent implements AfterViewInit, OnDestroy {
  protected readonly tooltipVisible = signal(false);
  protected readonly whatsappHref = `https://wa.me/${siteContent.whatsappNumber}?text=Hello%20Kidzee%20Jankipuram%2C%20I%20want%20to%20know%20about%20admissions.`;
  private tooltipTimer?: number;
  private hideTooltipTimer?: number;
  private footerObserver?: IntersectionObserver;
  private inquiryObserver?: IntersectionObserver;
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly router = inject(Router);
  private navigationSubscription?: Subscription;

  ngAfterViewInit(): void {
    if (!this.isBrowser) {
      return;
    }

    this.tooltipTimer = window.setTimeout(() => {
      this.tooltipVisible.set(true);
      this.hideTooltipTimer = window.setTimeout(() => this.tooltipVisible.set(false), 4000);
    }, 5000);

    const footer = document.querySelector('app-footer');
    if (footer && typeof IntersectionObserver !== 'undefined') {
      this.footerObserver = new IntersectionObserver(
        ([entry]) => {
          document.querySelector('app-whatsapp-button')?.classList.toggle('whatsapp-button--hidden', entry.isIntersecting);
        },
        { rootMargin: '0px 0px -65% 0px' },
      );
      this.footerObserver.observe(footer);
    }

    const inquiry = document.getElementById('inquiry');
    this.observeInquiry(inquiry);

    this.navigationSubscription = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => this.observeInquiry(document.getElementById('inquiry')));
  }

  ngOnDestroy(): void {
    if (this.tooltipTimer !== undefined) {
      window.clearTimeout(this.tooltipTimer);
    }
    if (this.hideTooltipTimer !== undefined) {
      window.clearTimeout(this.hideTooltipTimer);
    }
    this.footerObserver?.disconnect();
    this.inquiryObserver?.disconnect();
    this.navigationSubscription?.unsubscribe();
  }

  private observeInquiry(inquiry: HTMLElement | null): void {
    this.inquiryObserver?.disconnect();
    const button = document.querySelector('app-whatsapp-button');
    if (!inquiry || typeof IntersectionObserver === 'undefined') {
      button?.classList.remove('whatsapp-button--inquiry-visible');
      return;
    }

    this.inquiryObserver = new IntersectionObserver(
      ([entry]) => {
        button?.classList.toggle('whatsapp-button--inquiry-visible', entry.isIntersecting);
      },
      { threshold: 0.01 },
    );
    this.inquiryObserver.observe(inquiry);
  }
}
