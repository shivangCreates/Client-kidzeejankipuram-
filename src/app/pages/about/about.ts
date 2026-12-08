import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../services/seo.service';
import { MeetCentreHeadComponent } from '../../shared/meet-centre-head/meet-centre-head';
import { siteContent } from '../../data/site-content';
import { PageBannerComponent } from '../../shared/page-banner/page-banner';
import { ScrollRevealDirective } from '../../shared/scroll-reveal.directive';
import { SectionTitleComponent } from '../../shared/section-title/section-title';
import { WaveDividerComponent } from '../../shared/wave-divider/wave-divider';

@Component({
  selector: 'app-about-page',
  imports: [NgOptimizedImage, RouterLink, PageBannerComponent, ScrollRevealDirective, SectionTitleComponent, WaveDividerComponent, MeetCentreHeadComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class AboutPageComponent implements OnInit, OnDestroy {
  protected readonly content = siteContent;
  private readonly seoService = inject(SeoService);

  ngOnInit(): void {
    this.seoService.setHomeStructuredData();
    this.seoService.setCentreHeadStructuredData();
  }

  ngOnDestroy(): void {
    this.seoService.removeStructuredData('kidzee-business-jsonld');
    this.seoService.removeStructuredData('kidzee-centre-head-jsonld');
  }
}
