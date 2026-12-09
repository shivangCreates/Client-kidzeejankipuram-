import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Directive, ElementRef, OnDestroy, PLATFORM_ID, Renderer2, inject, input, output } from '@angular/core';

export type RevealVariant = 'fade-up' | 'fade-left' | 'fade-right' | 'zoom-in';

@Directive({
  selector: '[appScrollReveal]',
})
export class ScrollRevealDirective implements AfterViewInit, OnDestroy {
  readonly variant = input<RevealVariant>('fade-up', { alias: 'appScrollReveal' });
  readonly revealDelay = input(0);
  readonly revealed = output<void>();

  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly renderer = inject(Renderer2);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private observer?: IntersectionObserver;

  ngAfterViewInit(): void {
    const node = this.element.nativeElement;
    this.renderer.setAttribute(node, 'data-reveal', this.variant());
    this.renderer.setStyle(node, '--reveal-delay', `${Math.max(0, this.revealDelay())}ms`);
    this.renderer.setAttribute(node, 'data-reveal-pending', '');

    if (!this.isBrowser) {
      this.reveal();
      return;
    }

    const reducedMotion = typeof window.matchMedia === 'function'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      this.reveal();
      return;
    }

    this.observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          this.reveal();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' },
    );
    this.observer.observe(node);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  private reveal(): void {
    const node = this.element.nativeElement;
    this.renderer.removeAttribute(node, 'data-reveal-pending');
    this.renderer.setAttribute(node, 'data-revealed', '');
    this.revealed.emit();
    this.observer?.unobserve(node);
  }
}
