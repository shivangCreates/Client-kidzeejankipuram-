import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { siteContent, SiteImage } from '../../data/site-content';
import { GalleryLightboxComponent } from '../../shared/gallery-lightbox/gallery-lightbox';
import { PageBannerComponent } from '../../shared/page-banner/page-banner';
import { ScrollRevealDirective } from '../../shared/scroll-reveal.directive';
import { SectionTitleComponent } from '../../shared/section-title/section-title';

type GalleryFilter = 'All moments' | SiteImage['category'];

@Component({
  selector: 'app-gallery-page',
  imports: [NgOptimizedImage, GalleryLightboxComponent, PageBannerComponent, ScrollRevealDirective, SectionTitleComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './gallery.html',
  styleUrl: './gallery.scss',
})
export class GalleryPageComponent {
  protected readonly content = siteContent;
  protected readonly filters: readonly GalleryFilter[] = [
    siteContent.pageSections.filterAll,
    'Events',
    'Activities',
    'Campus',
    'Celebrations',
  ];
  protected readonly activeFilter = signal<GalleryFilter>(siteContent.pageSections.filterAll);
  protected readonly lightboxIndex = signal<number | null>(null);
  protected readonly filteredImages = computed(() => {
    const filter = this.activeFilter();
    return filter === siteContent.pageSections.filterAll
      ? siteContent.images
      : siteContent.images.filter((image) => image.category === filter);
  });

  protected setFilter(filter: GalleryFilter): void {
    this.activeFilter.set(filter);
  }

  protected openLightbox(index: number): void {
    this.lightboxIndex.set(index);
  }

  protected closeLightbox(): void {
    this.lightboxIndex.set(null);
  }
}
