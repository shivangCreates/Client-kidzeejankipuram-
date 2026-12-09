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
    expect(compiled.querySelector('img.hero__image[alt="Two children playing with colorful building blocks"]')).toBeTruthy();
    expect(compiled.querySelector('[role="dialog"]')).toBeNull();
    expect(compiled.querySelector('app-inquiry-form')).toBeTruthy();
    expect(document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href).toBe(
      'https://kidzeejankipuram.in/',
    );
    expect(document.getElementById('kidzee-business-jsonld')?.textContent).toContain('"@type":["ChildCare","LocalBusiness"]');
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
    expect(document.title).toBe('Why Kidzee? | The Kidzee Journey');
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
    expect(document.title).toBe('Contact Us | Kidzee Jankipuram');
    expect(document.querySelector<HTMLMetaElement>('meta[name="description"]')?.content).toContain(
      'Find Kidzee Jankipuram',
    );
    expect(document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href).toBe(
      'https://kidzeejankipuram.in/contact',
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
