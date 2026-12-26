export type WatchStatus =
  | 'watching'
  | 'completed'
  | 'plan_to_watch'
  | 'on_hold'
  | 'dropped';

export type TitleLanguage = 'en' | 'jp';
export type UILanguage = 'en' | 'ja' | 'hi' | 'es';

export type AudioBoostPreset =
  | 'off'
  | 'cinema'
  | 'dialogue'
  | 'bass'
  | 'night';

export type VibeId =
  | 'all'
  | 'hype'
  | 'cozy'
  | 'mindbending'
  | 'dark'
  | 'emotional'
  | 'cyber';

export interface AnimeTitle {
  romaji: string;
  english: string | null;
  native: string | null;
}

export interface AnimeCharacter {
  id: number;
  name: string;
  role: string;
  image: string;
  voiceActor?: {
    name: string;
    language: string;
    image?: string;
  };
}

export interface AnimeRelation {
  id: number;
  relationType: string;
  title: AnimeTitle;
  format: string;
  status: string;
  coverImage: string;
  averageScore: number | null;
}

export interface AnimeExternalLink {
  site: string;
  url: string;
  color?: string | null;
  icon?: string | null;
  language?: string | null;
}

export interface AnimeTag {
  name: string;
  rank: number;
  isMediaSpoiler: boolean;
}

export interface AnimeMedia {
  id: number;
  idMal?: number | null;
  title: AnimeTitle;
  synonyms?: string[];
  description: string;
  coverImage: {
    extraLarge?: string;
    large: string;
    color?: string | null;
  };
  bannerImage: string | null;
  format: string;
  status: string;
  episodes: number | null;
  duration: number | null;
  season: string | null;
  seasonYear: number | null;
  startDate?: {
    year: number | null;
    month: number | null;
    day: number | null;
  };
  averageScore: number | null;
  popularity?: number;
  genres: string[];
  studios: string[];
  tags?: AnimeTag[];
  trailer?: {
    id: string;
    site: string;
  } | null;
  nextAiringEpisode?: {
    airingAt: number;
    episode: number;
    timeUntilAiring: number;
  } | null;
  externalLinks?: AnimeExternalLink[];
  characters?: AnimeCharacter[];
  relations?: AnimeRelation[];
  recommendations?: AnimeMedia[];
  hasDub?: boolean;
}

export interface WatchlistEntry {
  animeId: number;
  status: WatchStatus;
  progress: number;
  score: number;
  notes: string;
  updatedAt: number;
  anime: AnimeMedia;
}

export interface ScheduleItem {
  id: number;
  airingAt: number;
  episode: number;
  media: AnimeMedia;
}

export interface AppSettings {
  appIcon: string;
  titleLang: TitleLanguage;
  uiLang: UILanguage;
  snowEnabled: boolean;
  snowIntensity: number;
  sidebarCollapsed: boolean;
  soundPreset: AudioBoostPreset;
  soundGain: number;
  eqBass: number;
  eqClarity: number;
  eqAir: number;
  compressorEnabled: boolean;
}
