import { ChangeDetectionStrategy, Component, ElementRef, inject, Renderer2 } from '@angular/core';
import { siteContent } from '../../../data/site-content';
import { HeroMascotComponent } from '../../../shared/hero-mascot/hero-mascot';

@Component({
  selector: 'app-home-hero',
  imports: [HeroMascotComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class HeroComponent {
  protected readonly content = siteContent;
  protected readonly callHref = `tel:+${siteContent.whatsappNumber}`;
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly renderer = inject(Renderer2);
  private readonly finePointer = typeof window.matchMedia === 'function'
    ? window.matchMedia('(hover: hover) and (pointer: fine)')
    : { matches: false };
  private readonly reducedMotion = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : { matches: false };

  protected moveDecorations(event: MouseEvent): void {
    if (!this.finePointer.matches || this.reducedMotion.matches) {
      return;
    }

    const bounds = this.element.nativeElement.getBoundingClientRect();
    const offsetX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const offsetY = (event.clientY - bounds.top) / bounds.height - 0.5;

    this.element.nativeElement.querySelectorAll<HTMLElement>('.hero__parallax').forEach((shape) => {
      const speed = Number(shape.dataset['parallaxSpeed'] ?? 0);
      this.renderer.setStyle(
        shape,
        'transform',
        `translate3d(${(-offsetX * speed).toFixed(2)}px, ${(-offsetY * speed).toFixed(2)}px, 0)`,
      );
    });
  }

  protected resetDecorations(): void {
    this.element.nativeElement.querySelectorAll<HTMLElement>('.hero__parallax').forEach((shape) => {
      this.renderer.removeStyle(shape, 'transform');
    });
  }
}
