import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { siteContent } from '../../data/site-content';
import { whyKidzeeContent } from '../../data/why-kidzee.content';
import { ScrollRevealDirective } from '../../shared/scroll-reveal.directive';
import { WaveDividerComponent } from '../../shared/wave-divider/wave-divider';

@Component({
  selector: 'app-why-kidzee-page',
  imports: [RouterLink, ScrollRevealDirective, WaveDividerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './why-kidzee.html',
  styleUrl: './why-kidzee.scss',
})
export class WhyKidzeePageComponent implements OnInit, AfterViewInit, OnDestroy {
  protected readonly content = whyKidzeeContent;
  protected readonly school = siteContent.school;
  protected readonly whatsappHref = `https://wa.me/${siteContent.whatsappNumber}?text=Hello%20Kidzee%20Jankipuram%2C%20I%20want%20to%20know%20about%20admissions.`;
  protected readonly navigation = whyKidzeeContent.navigation.slice(0, 2);
  protected readonly counterValues = signal(whyKidzeeContent.hero.counters.map(() => 0));
  protected readonly activeStation = signal(whyKidzeeContent.safety.id);
  protected readonly activeMind = signal('focused');
  protected readonly pathData = signal('');
  protected readonly viewWidth = signal(1000);
  protected readonly viewHeight = signal(1000);
  protected readonly pathLength = signal(0);
  protected readonly pathProgress = signal(0);
  protected readonly markerX = signal(0);
  protected readonly markerY = signal(0);
  protected readonly reducedMotion = signal(false);

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly stationObserver?: IntersectionObserver;
  private scrollFrame?: number;
  private measureFrame?: number;
  private counterFrame?: number;
  private reducedMotionQuery?: MediaQueryList;
  private resizeObserver?: ResizeObserver;

  constructor() {
    if (this.isBrowser && typeof IntersectionObserver !== 'undefined') {
      this.stationObserver = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (visible) {
            this.activeStation.set((visible.target as HTMLElement).id);
          }
        },
        { rootMargin: '-18% 0px -58% 0px', threshold: [0.05, 0.25, 0.5] },
      );
    }
  }

  ngOnInit(): void {
    if (this.isBrowser && typeof window.matchMedia === 'function') {
      this.reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      this.reducedMotion.set(this.reducedMotionQuery.matches);
      this.reducedMotionQuery.addEventListener('change', this.handleMotionPreference);
    }
    this.animateCounters();
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) {
      return;
    }

    const stations = this.host.nativeElement.querySelectorAll<HTMLElement>('.journey-station');
    stations.forEach((station) => this.stationObserver?.observe(station));

    const roadmap = this.host.nativeElement.querySelector<HTMLElement>('.journey-roadmap');
    if (roadmap && typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => this.measureRoadmap());
      this.resizeObserver.observe(roadmap);
    }

    window.addEventListener('scroll', this.schedulePathUpdate, { passive: true });
    window.addEventListener('resize', this.measureRoadmap, { passive: true });
    this.measureRoadmap();
  }

  ngOnDestroy(): void {
    this.stationObserver?.disconnect();
    this.resizeObserver?.disconnect();
    this.reducedMotionQuery?.removeEventListener('change', this.handleMotionPreference);
    if (this.isBrowser) {
      window.removeEventListener('scroll', this.schedulePathUpdate);
      window.removeEventListener('resize', this.measureRoadmap);
    }
    if (this.scrollFrame !== undefined) {
      window.cancelAnimationFrame(this.scrollFrame);
    }
    if (this.measureFrame !== undefined) {
      window.cancelAnimationFrame(this.measureFrame);
    }
    if (this.counterFrame !== undefined) {
      window.cancelAnimationFrame(this.counterFrame);
    }
  }

  protected setActiveMind(id: string): void {
    this.activeMind.set(id);
  }

  protected connectorPath(side: 'left' | 'right', y: number): string {
    const endX = side === 'left' ? 190 : 810;
    const controlX = side === 'left' ? 375 : 625;
    return `M 500 250 C ${controlX} 250, ${controlX} ${y}, ${endX} ${y}`;
  }

  protected readonly handleMotionPreference = (event: MediaQueryListEvent): void => {
    this.reducedMotion.set(event.matches);
    if (event.matches) {
      this.pathProgress.set(1);
      this.pathLength.set(this.host.nativeElement.querySelector<SVGPathElement>('.journey-roadmap__line')?.getTotalLength() ?? 0);
    } else {
      this.schedulePathUpdate();
    }
  };

  protected readonly schedulePathUpdate = (): void => {
    if (this.scrollFrame !== undefined) {
      return;
    }
    this.scrollFrame = window.requestAnimationFrame(() => {
      this.scrollFrame = undefined;
      this.updatePathProgress();
    });
  };

  protected readonly measureRoadmap = (): void => {
    if (this.measureFrame !== undefined) {
      window.cancelAnimationFrame(this.measureFrame);
    }
    this.measureFrame = window.requestAnimationFrame(() => {
      this.measureFrame = undefined;
      const roadmap = this.host.nativeElement.querySelector<HTMLElement>('.journey-roadmap');
      if (!roadmap) {
        return;
      }

      const bounds = roadmap.getBoundingClientRect();
      const width = Math.max(1, bounds.width);
      const height = Math.max(1, roadmap.scrollHeight);
      const points = Array.from(roadmap.querySelectorAll<HTMLElement>('.journey-station__node')).map((node) => {
        const nodeBounds = node.getBoundingClientRect();
        return {
          x: nodeBounds.left + nodeBounds.width / 2 - bounds.left,
          y: nodeBounds.top + nodeBounds.height / 2 - bounds.top,
        };
      });

      if (points.length < 2) {
        return;
      }

      this.viewWidth.set(width);
      this.viewHeight.set(height);
      this.pathData.set(points.reduce((path, point, index) => {
        if (index === 0) {
          return `M ${point.x} ${point.y}`;
        }
        const previous = points[index - 1];
        const middleY = (previous.y + point.y) / 2;
        return `${path} C ${previous.x} ${middleY}, ${point.x} ${middleY}, ${point.x} ${point.y}`;
      }, ''));

      if (this.reducedMotion()) {
        this.pathProgress.set(1);
        window.requestAnimationFrame(() => {
          this.pathLength.set(this.host.nativeElement.querySelector<SVGPathElement>('.journey-roadmap__line')?.getTotalLength() ?? 0);
        });
      } else {
        this.schedulePathUpdate();
      }
    });
  };

  private animateCounters(): void {
    if (!this.isBrowser || this.reducedMotion()) {
      this.counterValues.set(whyKidzeeContent.hero.counters.map((counter) => counter.value));
      return;
    }

    const start = performance.now();
    const duration = 1100;
    const step = (now: number): void => {
      const progress = Math.min(1, (now - start) / duration);
      this.counterValues.set(whyKidzeeContent.hero.counters.map((counter) => Math.round(counter.value * progress)));
      if (progress < 1) {
        this.counterFrame = window.requestAnimationFrame(step);
      }
    };
    this.counterFrame = window.requestAnimationFrame(step);
  }

  private updatePathProgress(): void {
    const roadmap = this.host.nativeElement.querySelector<HTMLElement>('.journey-roadmap');
    const path = this.host.nativeElement.querySelector<SVGPathElement>('.journey-roadmap__line');
    if (!roadmap || !path || this.reducedMotion()) {
      if (this.reducedMotion()) {
        this.pathProgress.set(1);
      }
      return;
    }

    const length = path.getTotalLength();
    const bounds = roadmap.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, (window.innerHeight * 0.68 - bounds.top) / bounds.height));
    const point = path.getPointAtLength(length * progress);
    this.pathLength.set(length);
    this.pathProgress.set(progress);
    this.markerX.set(point.x);
    this.markerY.set(point.y);
  }
}
