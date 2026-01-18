export interface Anime {
  id: number;
  title: string;
  nextEpisodeTime: Date;
  currentEpisode: number;
  totalEpisodes: number;
  thumbnail: string;
  videoUrl?: string;
  episodeTitle?: string;
  duration?: string;
}

export interface Comment {
  id: number;
  animeId: number;
  user: string;
  text: string;
  timestamp: Date;
}

export interface Countdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}
