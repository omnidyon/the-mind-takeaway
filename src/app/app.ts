import { Component, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router, NavigationEnd, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs/operators';
import { Header } from './core/components/header/header';
import { Footer } from './core/components/footer/footer';
import { SeoMetaService } from './core/seo/seo-meta.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly router = inject(Router);
  private readonly seoMetaService = inject(SeoMetaService);
  private readonly platformId = inject(PLATFORM_ID);

  constructor() {
    this.seoMetaService.setStructuredData({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'The Mind Takeaway',
      url: 'https://www.themindtakeaway.com',
      logo: 'https://www.themindtakeaway.com/assets/logo/logo-og.png',
      description:
        'Leadership coaching, workshops, and development programs for individuals, teams, and organisations. Based in Berlin and London.',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '2185 Davenport House, 261 Bolton Road',
        addressLocality: 'Bury',
        addressRegion: 'Greater Manchester',
        postalCode: 'BL8 2NZ',
        addressCountry: 'GB',
      },
      founder: [
        { '@type': 'Person', name: 'Mira Culic Griffiths' },
        { '@type': 'Person', name: 'Peter Griffiths' },
      ],
      sameAs: [
        'https://www.linkedin.com/company/the-mind-takeaway',
        'https://www.instagram.com/themindtakeaway/',
        'https://www.facebook.com/themindtakeaway',
      ],
    });

    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event) => {
        const navEnd = event as NavigationEnd;
        this.seoMetaService.updateForRoute(navEnd.urlAfterRedirects);

        if (isPlatformBrowser(this.platformId)) {
          window.scrollTo(0, 0);
        }
      });
  }
}
