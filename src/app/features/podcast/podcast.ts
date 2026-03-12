import { Component, signal } from '@angular/core';
import { SectionHeading } from '../../core/components/section-heading/section-heading';
import { Button } from '../../core/components/button/button';
import { PODCAST_EPISODES } from '../../data/podcast-episodes.data';
import { SOCIAL_LINKS } from '../../data/site.data';
import { PodcastEpisode } from '../../core/models/podcast-episode.model';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-podcast',
  standalone: true,
  imports: [SectionHeading, Button],
  templateUrl: './podcast.html',
  styleUrl: './podcast.scss',
})
export class Podcast {
  readonly episodes: PodcastEpisode[] = PODCAST_EPISODES;
  readonly spotifyShowUrl = SOCIAL_LINKS.spotify;
  readonly applePodcastsUrl = SOCIAL_LINKS.applePodcasts;
  readonly selectedEpisode = signal<PodcastEpisode | null>(null);

  constructor(private sanitizer: DomSanitizer) {}

  getEmbedUrl(episode: PodcastEpisode): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://open.spotify.com/embed/episode/${episode.spotifyId}?utm_source=generator&theme=0`,
    );
  }

  formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }

  selectEpisode(episode: PodcastEpisode): void {
    this.selectedEpisode.set(
      this.selectedEpisode()?.id === episode.id ? null : episode,
    );
  }
}
