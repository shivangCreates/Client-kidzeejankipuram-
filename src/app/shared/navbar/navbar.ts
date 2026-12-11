import { Component, output, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { siteContent } from '../../data/site-content';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class NavbarComponent {
  protected readonly schoolPhone = siteContent.school.phone;
  protected readonly callHref = `tel:+${siteContent.whatsappNumber}`;
  readonly menuStateChange = output<boolean>();
  protected readonly menuOpen = signal(false);
  protected readonly programmesOpen = signal(false);

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
    this.menuStateChange.emit(this.menuOpen());
    if (!this.menuOpen()) {
      this.programmesOpen.set(false);
    }
  }

  protected toggleProgrammes(): void {
    this.programmesOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
    this.programmesOpen.set(false);
    this.menuStateChange.emit(false);
  }
}
