import { Component, computed, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Button } from '../../core/components/button/button';
import { PODCAST_EPISODES } from '../../data/podcast-episodes.data';
import { PodcastEpisode } from '../../core/models/podcast-episode.model';

@Component({
  selector: 'app-podcast-episode',
  standalone: true,
  imports: [Button, RouterLink],
  templateUrl: './podcast-episode.html',
  styleUrl: './podcast-episode.scss',
})
export class PodcastEpisodePage {
  readonly episode = signal<PodcastEpisode | null>(null);
  readonly notFound = signal(false);

  constructor(private route: ActivatedRoute) {
    const slug = this.route.snapshot.paramMap.get('slug');
    const found = PODCAST_EPISODES.find((ep) => ep.slug === slug);
    if (found) {
      this.episode.set(found);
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
