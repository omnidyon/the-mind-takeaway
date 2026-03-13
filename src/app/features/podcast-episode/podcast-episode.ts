import { Component, signal, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Button } from '../../core/components/button/button';
import { PODCAST_EPISODES } from '../../data/podcast-episodes.data';
import { PodcastEpisode } from '../../core/models/podcast-episode.model';
import { SeoMetaService } from '../../core/seo/seo-meta.service';
import { BASE_SEO_URL } from '../../core/seo/seo-meta.config';

@Component({
  selector: 'app-podcast-episode',
  standalone: true,
  imports: [Button, RouterLink],
  templateUrl: './podcast-episode.html',
  styleUrl: './podcast-episode.scss',
})
export class PodcastEpisodePage {
  private readonly seoMetaService = inject(SeoMetaService);
  readonly episode = signal<PodcastEpisode | null>(null);
  readonly notFound = signal(false);

  constructor(private route: ActivatedRoute) {
    const slug = this.route.snapshot.paramMap.get('slug');
    const found = PODCAST_EPISODES.find((ep) => ep.slug === slug);
    if (found) {
      this.episode.set(found);
      this.seoMetaService.update({
        title: `${found.title} — The Mind Takeaway Podcast`,
        description: found.description ?? `Listen to "${found.title}" from The Mind Takeaway Podcast.`,
        canonicalUrl: `${BASE_SEO_URL}/podcast/${found.slug}`,
        ogUrl: `${BASE_SEO_URL}/podcast/${found.slug}`,
        ogType: 'article',
        ogImage: found.thumbnail ? `${BASE_SEO_URL}/${found.thumbnail}` : undefined,
        twitterCard: 'summary_large_image',
      });
    } else {
      this.notFound.set(true);
    }
  }

  formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }
}
