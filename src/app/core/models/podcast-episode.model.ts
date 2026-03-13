export interface PodcastEpisode {
  title: string;
  slug: string;
  description?: string;
  date: string;
  durationMinutes?: number;
  thumbnail?: string;
  applePodcastsUrl?: string;
  audioUrl?: string;
}
