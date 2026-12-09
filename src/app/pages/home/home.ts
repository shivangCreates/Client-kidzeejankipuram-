import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { isPlatformBrowser, NgOptimizedImage } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';
import { RouterLink } from '@angular/router';
import { siteContent } from '../../data/site-content';
import { FaqAccordionComponent } from '../../shared/faq-accordion/faq-accordion';
import { GalleryLightboxComponent } from '../../shared/gallery-lightbox/gallery-lightbox';
import { ScrollRevealDirective } from '../../shared/scroll-reveal.directive';
import { SectionTitleComponent } from '../../shared/section-title/section-title';
import { WaveDividerComponent } from '../../shared/wave-divider/wave-divider';
import { EnquiryFormComponent } from '../../shared/inquiry-form/inquiry-form';
import { MeetCentreHeadComponent } from '../../shared/meet-centre-head/meet-centre-head';
import { SeoService } from '../../services/seo.service';
import { HeroComponent } from './hero/hero';

@Component({
  selector: 'app-home-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    NgOptimizedImage,
    RouterLink,
    ScrollRevealDirective,
    SectionTitleComponent,
    WaveDividerComponent,
    FaqAccordionComponent,
    GalleryLightboxComponent,
    EnquiryFormComponent,
    MeetCentreHeadComponent,
    HeroComponent,
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomePageComponent implements OnInit, OnDestroy {
  protected readonly content = siteContent;
  protected readonly counterValues = signal(siteContent.counters.map(() => 0));
  protected readonly featuredImages = siteContent.images.filter((image) => image.category === 'Activities');
  protected readonly testimonialIndex = signal(0);
  protected readonly carouselPaused = signal(false);
  protected readonly galleryIndex = signal<number | null>(null);
  protected readonly ratingStars = [1, 2, 3, 4, 5];
  protected readonly whatsappHref = `https://wa.me/${siteContent.whatsappNumber}?text=Hello%20Kidzee%20Jankipuram%2C%20I%20want%20to%20know%20about%20admissions.`;
  protected readonly mapEmbedUrl: SafeResourceUrl = inject(DomSanitizer).bypassSecurityTrustResourceUrl(
    siteContent.school.mapEmbedUrl,
  );
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private countersStarted = false;
  private carouselTimer?: number;
  private counterFrame?: number;
  private touchStartX: number | null = null;
  private readonly seoService = inject(SeoService);

  ngOnInit(): void {
    this.seoService.setHomeStructuredData();
    if (!this.isBrowser) {
      return;
    }

    const prefersReducedMotion = typeof window.matchMedia === 'function'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion) {
      this.carouselTimer = window.setInterval(() => {
        if (!this.carouselPaused()) {
          this.testimonialIndex.update((index) => (index + 1) % siteContent.testimonials.length);
        }
      }, 5000);
    }
  }

  ngOnDestroy(): void {
    this.seoService.removeStructuredData('kidzee-business-jsonld');
    if (this.carouselTimer !== undefined) {
      window.clearInterval(this.carouselTimer);
    }
    if (this.counterFrame !== undefined) {
      window.cancelAnimationFrame(this.counterFrame);
    }
  }

  protected startCounters(): void {
    if (this.countersStarted) {
      return;
    }

    this.countersStarted = true;
    if (!this.isBrowser) {
      this.counterValues.set(siteContent.counters.map((counter) => counter.value));
      return;
    }

    const startedAt = performance.now();
    const duration = 1400;
    const update = (now: number): void => {
      const progress = Math.min(1, (now - startedAt) / duration);
      this.counterValues.set(siteContent.counters.map((counter) => Math.round(counter.value * progress)));
      if (progress < 1) {
        this.counterFrame = requestAnimationFrame(update);
      }
    };

    this.counterFrame = requestAnimationFrame(update);
  }

  protected setTestimonial(index: number): void {
    this.testimonialIndex.set(index);
  }

  protected pauseCarousel(paused: boolean): void {
    this.carouselPaused.set(paused);
  }

  protected onTouchStart(event: TouchEvent): void {
    this.touchStartX = event.changedTouches.item(0)?.clientX ?? null;
  }

  protected onTouchEnd(event: TouchEvent): void {
    const endX = event.changedTouches.item(0)?.clientX;
    if (this.touchStartX === null || endX === undefined) {
      return;
    }

    const difference = this.touchStartX - endX;
    if (Math.abs(difference) > 40) {
      this.testimonialIndex.update((index) =>
        (index + (difference > 0 ? 1 : siteContent.testimonials.length - 1)) % siteContent.testimonials.length,
      );
    }
    this.touchStartX = null;
  }

  protected openGallery(index: number): void {
    this.galleryIndex.set(index);
  }

  protected closeGallery(): void {
    this.galleryIndex.set(null);
  }
}
