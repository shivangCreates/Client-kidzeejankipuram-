import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { siteContent } from '../../data/site-content';
import { SeoService } from '../../services/seo.service';
import { FaqAccordionComponent } from '../../shared/faq-accordion/faq-accordion';
import { PageBannerComponent } from '../../shared/page-banner/page-banner';
import { ScrollRevealDirective } from '../../shared/scroll-reveal.directive';
import { SectionTitleComponent } from '../../shared/section-title/section-title';
import { WaveDividerComponent } from '../../shared/wave-divider/wave-divider';

@Component({
  selector: 'app-admissions-page',
  imports: [RouterLink, FaqAccordionComponent, PageBannerComponent, ScrollRevealDirective, SectionTitleComponent, WaveDividerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './admissions.html',
  styleUrl: './admissions.scss',
})
export class AdmissionsPageComponent implements OnInit, OnDestroy {
  protected readonly content = siteContent;
  protected readonly whatsappHref = `https://wa.me/${siteContent.whatsappNumber}?text=Hello%20Kidzee%20Jankipuram%2C%20I%20want%20to%20know%20about%20admissions.`;
  private readonly seoService = inject(SeoService);

  ngOnInit(): void {
    this.seoService.setAdmissionsFaqStructuredData();
  }

  ngOnDestroy(): void {
    this.seoService.removeStructuredData('kidzee-admissions-faq-jsonld');
  }
}
