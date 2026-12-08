import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { siteContent } from '../../data/site-content';
import { PageBannerComponent } from '../../shared/page-banner/page-banner';
import { ScrollRevealDirective } from '../../shared/scroll-reveal.directive';
import { SectionTitleComponent } from '../../shared/section-title/section-title';
import { InquiryFormComponent } from '../../shared/inquiry-form/inquiry-form';

@Component({
  selector: 'app-contact-page',
  imports: [PageBannerComponent, ScrollRevealDirective, SectionTitleComponent, InquiryFormComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class ContactPageComponent {
  protected readonly content = siteContent;
  protected readonly mapEmbedUrl: SafeResourceUrl = inject(DomSanitizer).bypassSecurityTrustResourceUrl(
    siteContent.school.mapEmbedUrl,
  );
  protected readonly whatsappHref = `https://wa.me/${siteContent.whatsappNumber}?text=Hello%20Kidzee%20Jankipuram%2C%20I%20want%20to%20know%20about%20admissions.`;
}
