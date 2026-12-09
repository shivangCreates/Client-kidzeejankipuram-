import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, Subscription } from 'rxjs';
import { SeoService } from './services/seo.service';
import { AdmissionPopupComponent } from './shared/admission-popup/admission-popup';
import { FooterComponent } from './shared/footer/footer';
import { WhatsappButtonComponent } from './shared/whatsapp-button/whatsapp-button';
import { NavbarComponent } from './shared/navbar/navbar';
import { SplashComponent } from './shared/splash/splash';
import { TopbarComponent } from './shared/topbar/topbar';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterOutlet,
    TopbarComponent,
    NavbarComponent,
    FooterComponent,
    SplashComponent,
    AdmissionPopupComponent,
    WhatsappButtonComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit, OnDestroy {
  protected readonly mobileMenuOpen = signal(false);
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router);
  private readonly seoService = inject(SeoService);
  private navigationSubscription?: Subscription;

  ngOnInit(): void {
    this.navigationSubscription = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => this.updateRouteMetadata());
  }

  ngOnDestroy(): void {
    this.navigationSubscription?.unsubscribe();
  }

  protected onMenuStateChange(isOpen: boolean): void {
    this.mobileMenuOpen.set(isOpen);
  }

  private updateRouteMetadata(): void {
    let activeRoute = this.router.routerState.snapshot.root;
    while (activeRoute.firstChild) {
      activeRoute = activeRoute.firstChild;
    }

    this.seoService.setRouteMetadata(
      activeRoute.title ?? 'Kidzee Preschool & Daycare | Sector G, Jankipuram, Lucknow',
      activeRoute.data['description'] ?? 'Preschool and daycare in Sector G, Jankipuram, Lucknow.',
      this.router.url,
    );
    const fragment = this.router.routerState.snapshot.root.fragment;
    const target = fragment ? this.document.getElementById(fragment) : null;
    if (target && typeof window !== 'undefined' && typeof target.scrollIntoView === 'function') {
      window.setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    } else {
      this.document.documentElement.scrollTop = 0;
      this.document.body.scrollTop = 0;
    }
  }
}
