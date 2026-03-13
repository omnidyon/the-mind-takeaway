import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';
import { SeoMetaDefinition } from '../models/seo-meta.model';
import { SEO_CONFIG, DEFAULT_SEO } from './seo-meta.config';

@Injectable({ providedIn: 'root' })
export class SeoMetaService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  updateForRoute(path: string): void {
    const normalised = path === '' ? '/' : path;
    const config = SEO_CONFIG[normalised] ?? DEFAULT_SEO;
    this.update(config);
  }

  update(config: SeoMetaDefinition): void {
    this.title.setTitle(config.title);
    this.setMeta('description', config.description);

    if (config.keywords) {
      this.setMeta('keywords', config.keywords);
    }

    this.setMeta('og:title', config.ogTitle ?? config.title);
    this.setMeta('og:description', config.ogDescription ?? config.description);
    this.setMeta('og:type', config.ogType ?? 'website');

    if (config.ogImage) {
      this.setMeta('og:image', config.ogImage);
    }
    if (config.ogUrl) {
      this.setMeta('og:url', config.ogUrl);
    }

    this.setMeta('twitter:card', config.twitterCard ?? 'summary_large_image');
    this.setMeta('twitter:title', config.twitterTitle ?? config.title);
    this.setMeta('twitter:description', config.twitterDescription ?? config.description);

    if (config.twitterImage ?? config.ogImage) {
      this.setMeta('twitter:image', (config.twitterImage ?? config.ogImage)!);
    }

    this.updateCanonical(config.canonicalUrl);
  }

  private setMeta(name: string, content: string): void {
    const isOg = name.startsWith('og:');
    const isTwitter = name.startsWith('twitter:');

    if (isOg) {
      this.meta.updateTag({ property: name, content });
    } else if (isTwitter) {
      this.meta.updateTag({ name, content });
    } else {
      this.meta.updateTag({ name, content });
    }
  }

  setStructuredData(data: Record<string, unknown>): void {
    let script = this.document.querySelector(
      'script[type="application/ld+json"]',
    ) as HTMLScriptElement | null;

    if (!script) {
      script = this.document.createElement('script');
      script.setAttribute('type', 'application/ld+json');
      this.document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
  }

  private updateCanonical(url?: string): void {
    let link = this.document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;

    if (url) {
      if (!link) {
        link = this.document.createElement('link');
        link.setAttribute('rel', 'canonical');
        this.document.head.appendChild(link);
      }
      link.setAttribute('href', url);
    } else if (link) {
      link.remove();
    }
  }
}
