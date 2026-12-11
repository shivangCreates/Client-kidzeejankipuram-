import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the shared site shell and home page', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl('/');
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-topbar')).toBeTruthy();
    expect(compiled.querySelector('h1')?.textContent).toContain('Where kids');
    expect(compiled.querySelector('.trust-strip')).toBeNull();
    expect(compiled.querySelector<HTMLAnchorElement>('.topbar__call-button')?.href).toBe('tel:+918604632318');
    expect(compiled.querySelector('.topbar__right')?.firstElementChild?.classList.contains('topbar__call-button')).toBe(true);
    expect(compiled.querySelectorAll('app-social-links')).toHaveLength(2);
    expect(compiled.querySelectorAll('app-footer app-social-links a')).toHaveLength(3);
    expect(compiled.querySelectorAll('app-topbar app-social-links a')).toHaveLength(3);
    expect(compiled.querySelector<HTMLAnchorElement>('app-footer app-social-links a[href*="instagram.com"]')?.href).toBe(
      'https://www.instagram.com/kidzeejankipuramlucknow/',
    );
    expect(compiled.querySelector<HTMLAnchorElement>('app-footer app-social-links a[href*="facebook.com"]')?.href).toBe(
      'https://www.facebook.com/share/1AEPsWNRpR/?mibextid=wwXIfr',
    );
    expect(compiled.querySelector<HTMLAnchorElement>('app-footer app-social-links a[href*="youtube.com"]')?.href).toBe(
      'https://www.youtube.com/@kidzeejankipuram',
    );
    expect(compiled.querySelector('img.hero__image[alt="Two children playing with colorful building blocks"]')).toBeTruthy();
    expect(compiled.querySelector('[role="dialog"]')).toBeNull();
    expect(compiled.querySelector('app-inquiry-form')).toBeTruthy();
    expect(document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href).toBe(
      'https://www.kidzeejankipuram.com/',
    );
    expect(document.querySelectorAll('link[rel="canonical"]')).toHaveLength(1);
    const businessData = JSON.parse(document.getElementById('kidzee-business-jsonld')?.textContent ?? '{}');
    expect(businessData['@type']).toEqual(['ChildCare', 'LocalBusiness']);
    expect(businessData.telephone).toBe('+918604632318');
    expect(businessData.address.addressLocality).toBe('Lucknow');
    expect(businessData.geo).toEqual({
      '@type': 'GeoCoordinates',
      latitude: 26.913311,
      longitude: 80.9528122,
    });
    expect(businessData.hasMap).toContain('google.com/maps');
    expect(compiled.querySelector<HTMLAnchorElement>('.whatsapp__link')?.href).toContain(
      'https://wa.me/918604632318?text=Hello%20Kidzee%20Jankipuram',
    );
  });

  it('should lazy load the configured inner pages', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl('/about');
    fixture.detectChanges();
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).querySelector('h1')?.textContent).toContain('About Us');
  });

  it('should lazy load the Why Kidzee journey with the first two roadmap stations', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl('/why-kidzee');
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(document.title).toBe('Why Choose Kidzee? | Jankipuram Preschool');
    expect(compiled.querySelectorAll('h1')).toHaveLength(1);
    expect(compiled.querySelector('#station-safety h2')?.textContent).toContain('Safety & Security');
    expect(compiled.querySelector('#station-pentemind h2')?.textContent).toContain('Pentemind');
    expect(compiled.querySelectorAll('.journey-station__node')).toHaveLength(2);
    expect(compiled.querySelector('app-navbar nav a[href="/why-kidzee"]')).toBeTruthy();
  });

  it('should update route metadata and render the not-found page', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/contact');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(document.title).toBe('Contact Kidzee | Sector G, Jankipuram, Lucknow');
    expect(document.querySelector<HTMLMetaElement>('meta[name="description"]')?.content).toContain(
      'Contact Kidzee Jankipuram preschool at Sector G, Lucknow.',
    );
    expect(document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href).toBe(
      'https://www.kidzeejankipuram.com/contact',
    );
    expect(document.querySelector<HTMLMetaElement>('meta[property="og:url"]')?.content).toBe(
      'https://www.kidzeejankipuram.com/contact',
    );

    await router.navigateByUrl('/admissions');
    fixture.detectChanges();
    await fixture.whenStable();
    const faqStructuredData = document.getElementById('kidzee-admissions-faq-jsonld')?.textContent;
    expect(faqStructuredData).toContain('"@type":"FAQPage"');
    expect(JSON.parse(faqStructuredData ?? '{}').mainEntity).toHaveLength(6);

    await router.navigateByUrl('/unknown-page');
    fixture.detectChanges();
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).querySelector('h1')?.textContent).toContain('We can’t find');
    expect(document.title).toBe('Page not found | Kidzee Jankipuram');
    expect(document.getElementById('kidzee-admissions-faq-jsonld')).toBeNull();
  });
});
