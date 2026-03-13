import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button } from '../../core/components/button/button';
import { PODCAST_EPISODES } from '../../data/podcast-episodes.data';
import { SOCIAL_LINKS } from '../../data/site.data';
import { PodcastEpisode } from '../../core/models/podcast-episode.model';

const PAGE_SIZE = 10;

@Component({
  selector: 'app-podcast',
  standalone: true,
  imports: [Button, RouterLink],
  templateUrl: './podcast.html',
  styleUrl: './podcast.scss',
})
export class Podcast {
  private readonly allEpisodes: PodcastEpisode[] = PODCAST_EPISODES;
  readonly spotifyShowUrl = SOCIAL_LINKS.spotify;
  readonly applePodcastsUrl = SOCIAL_LINKS.applePodcasts;
  readonly searchQuery = signal('');
  readonly visibleCount = signal(PAGE_SIZE);

  readonly filteredEpisodes = computed(() => {
    const query = this.searchQuery().toLowerCase().trim();
    if (!query) return this.allEpisodes;
    return this.allEpisodes.filter(
      (ep) =>
        ep.title.toLowerCase().includes(query) ||
        ep.description?.toLowerCase().includes(query),
    );
  });

  readonly visibleEpisodes = computed(() =>
    this.filteredEpisodes().slice(0, this.visibleCount()),
  );

  readonly hasMore = computed(
    () => this.visibleCount() < this.filteredEpisodes().length,
  );

  formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }

  onSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchQuery.set(value);
    this.visibleCount.set(PAGE_SIZE);
  }

  loadMore(): void {
    this.visibleCount.update((count) => count + PAGE_SIZE);
  }
}
