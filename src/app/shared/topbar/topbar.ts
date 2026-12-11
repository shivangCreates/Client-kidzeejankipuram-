import { Component } from '@angular/core';
import { siteContent } from '../../data/site-content';
import { SocialLinksComponent } from '../social-links/social-links';

@Component({
  selector: 'app-topbar',
  imports: [SocialLinksComponent],
  templateUrl: './topbar.html',
  styleUrl: './topbar.scss',
})
export class TopbarComponent {
  protected readonly schoolPhone = siteContent.school.phone;
  protected readonly callHref = `tel:+${siteContent.whatsappNumber}`;
}
