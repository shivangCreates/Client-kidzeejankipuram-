import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { centreHeadContent } from '../../data/centre-head.content';
import { siteContent } from '../../data/site-content';
import { ScrollRevealDirective } from '../scroll-reveal.directive';
import { SectionTitleComponent } from '../section-title/section-title';

@Component({
  selector: 'app-meet-centre-head',
  imports: [NgOptimizedImage, RouterLink, ScrollRevealDirective, SectionTitleComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './meet-centre-head.html',
  styleUrl: './meet-centre-head.scss',
})
export class MeetCentreHeadComponent {
  @Input() variant: 'compact' | 'full' = 'full';

  protected readonly content = centreHeadContent;
  protected readonly compactCredentials = centreHeadContent.credentials.slice(0, 3);
  protected readonly whatsappHref = `https://wa.me/${siteContent.whatsappNumber}?text=${encodeURIComponent(centreHeadContent.actions.whatsappMessage)}`;
}
