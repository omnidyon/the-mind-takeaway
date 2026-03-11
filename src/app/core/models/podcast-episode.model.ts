export interface PodcastEpisode {
  id: string;
  title: string;
  description?: string;
  date: string;
  duration: string;
  location?: string;
  spotifyId?: string;
  applePodcastsUrl?: string;
  thumbnail?: string;
  guests?: string[];
}
