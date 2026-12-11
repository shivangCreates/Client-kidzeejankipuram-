import { Component } from '@angular/core';
import { siteContent } from '../../data/site-content';

@Component({
  selector: 'app-social-links',
  templateUrl: './social-links.html',
  styleUrl: './social-links.scss',
})
export class SocialLinksComponent {
  protected readonly links = [
    { name: 'Instagram', id: 'instagram', href: siteContent.seo.socialLinks[0] },
    { name: 'Facebook', id: 'facebook', href: siteContent.seo.socialLinks[1] },
    { name: 'YouTube', id: 'youtube', href: siteContent.seo.socialLinks[2] },
  ];
}
