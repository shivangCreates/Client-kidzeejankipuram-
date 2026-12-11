import { Component } from '@angular/core';
import { SocialLinksComponent } from '../social-links/social-links';

@Component({
  selector: 'app-topbar',
  imports: [SocialLinksComponent],
  templateUrl: './topbar.html',
  styleUrl: './topbar.scss',
})
export class TopbarComponent {}
