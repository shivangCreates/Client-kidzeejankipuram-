import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { centreHeadContent } from '../data/centre-head.content';
import { siteContent } from '../data/site-content';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly document = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly title = inject(Title);
  private readonly siteUrl = siteContent.seo.siteUrl.replace(/\/$/, '');
  private readonly imageUrl = new URL(siteContent.seo.openGraphImage, `${this.siteUrl}/`).toString();

  setRouteMetadata(title: string, description: string, routeUrl: string): void {
    const path = routeUrl.split(/[?#]/, 1)[0] || '/';
    const url = new URL(path, `${this.siteUrl}/`).toString();

    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ name: 'theme-color', content: '#FFF9EE' });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:image', content: this.imageUrl });
    this.meta.updateTag({ property: 'og:image:alt', content: 'Kidzee Jankipuram preschool and daycare' });
    this.meta.updateTag({ property: 'og:image:width', content: '1200' });
    this.meta.updateTag({ property: 'og:image:height', content: '630' });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: description });
    this.meta.updateTag({ name: 'twitter:image', content: this.imageUrl });
    this.setCanonicalUrl(url);
  }

  setHomeStructuredData(): void {
    const school = siteContent.school;
    const confirmedPhone = this.isConfirmed(school.phone) ? school.phone : undefined;
    const confirmedEmail = this.isConfirmed(school.email) ? school.email : undefined;
    const telephone = confirmedPhone
      ? confirmedPhone.startsWith('+')
        ? confirmedPhone
        : `+91${confirmedPhone.replace(/\D/g, '')}`
      : undefined;
    const image = this.imageUrl;

    this.setJsonLd('kidzee-business-jsonld', {
      '@context': 'https://schema.org',
      '@id': `${this.siteUrl}/#school`,
      '@type': ['ChildCare', 'LocalBusiness'],
      name: school.name,
      url: this.siteUrl,
      description: siteContent.hero.description,
      ...(telephone ? { telephone } : {}),
      ...(confirmedEmail ? { email: confirmedEmail } : {}),
      image,
      logo: new URL('/assets/images/brand/kidzee.png', `${this.siteUrl}/`).toString(),
      address: {
        '@type': 'PostalAddress',
        streetAddress: school.streetAddress,
        addressLocality: school.addressLocality,
        addressRegion: school.addressRegion,
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: school.geo.latitude,
        longitude: school.geo.longitude,
      },
      hasMap: school.mapUrl,
      areaServed: ['Sector G, Jankipuram', 'Lucknow'],
      ...(siteContent.seo.socialLinks.length > 0 ? { sameAs: siteContent.seo.socialLinks } : {}),
      potentialAction: {
        '@type': 'ContactAction',
        target: `${this.siteUrl}/contact`,
        name: 'Contact Kidzee Jankipuram',
      },
    });
  }

  setAdmissionsFaqStructuredData(): void {
    this.setJsonLd('kidzee-admissions-faq-jsonld', {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: siteContent.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  setCentreHeadStructuredData(): void {
    this.setJsonLd('kidzee-centre-head-jsonld', {
      '@context': 'https://schema.org',
      '@type': 'Person',
      '@id': `${this.siteUrl}/about#centre-head`,
      name: centreHeadContent.name,
      jobTitle: centreHeadContent.jobTitle,
      image: new URL(centreHeadContent.photo.src, `${this.siteUrl}/`).toString(),
      worksFor: { '@id': `${this.siteUrl}/#school` },
    });
  }

  removeStructuredData(id: string): void {
    this.document.getElementById(id)?.remove();
  }

  private setCanonicalUrl(url: string): void {
    let canonical = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.rel = 'canonical';
      this.document.head.appendChild(canonical);
    }
    canonical.href = url;
  }

  private setJsonLd(id: string, data: Record<string, unknown>): void {
    let script = this.document.getElementById(id) as HTMLScriptElement | null;
    if (!script) {
      script = this.document.createElement('script');
      script.id = id;
      script.type = 'application/ld+json';
      this.document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
  }

  private isConfirmed(value: string): boolean {
    return !value.toLowerCase().includes('to be confirmed');
  }
}
