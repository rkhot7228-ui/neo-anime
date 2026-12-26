import { FALLBACK_ANIME, getFallbackSchedule } from '../data/fallbackAnime';
import type { AnimeMedia, ScheduleItem } from '../types/anime';

const ANILIST_ENDPOINT = 'https://graphql.anilist.co';
const cache = new Map<string, { expires: number; data: unknown }>();
const CACHE_TTL_MS = 5 * 60 * 1000;

const MEDIA_CARD_FIELDS = `
  id
  idMal
  title {
    romaji
    english
    native
  }
  synonyms
  description(asHtml: false)
  coverImage {
    extraLarge
    large
    color
  }
  bannerImage
  format
  status
  episodes
  duration
  season
  seasonYear
  startDate {
    year
    month
    day
  }
  averageScore
  popularity
  genres
  studios(isMain: true) {
    nodes {
      name
    }
  }
  trailer {
    id
    site
  }
  nextAiringEpisode {
    airingAt
    episode
    timeUntilAiring
  }
  externalLinks {
    site
    url
    color
    icon
    language
  }
`;

function normalizeMedia(raw: any): AnimeMedia {
  const cleanDescription = (raw.description ?? 'No synopsis available.')
    .replace(/<[^>]*>/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  const links = (raw.externalLinks ?? []).map((l: any) => ({
    site: l.site,
    url: l.url,
    color: l.color,
    icon: l.icon,
    language: l.language,
  }));

  return {
    id: raw.id,
    idMal: raw.idMal,
    title: {
      romaji: raw.title?.romaji ?? raw.title?.english ?? 'Unknown Title',
      english: raw.title?.english ?? null,
      native: raw.title?.native ?? null,
    },
    synonyms: raw.synonyms ?? [],
    description: cleanDescription,
    coverImage: {
      extraLarge: raw.coverImage?.extraLarge ?? raw.coverImage?.large ?? '',
      large: raw.coverImage?.large ?? raw.coverImage?.extraLarge ?? '',
      color: raw.coverImage?.color ?? null,
    },
    bannerImage: raw.bannerImage ?? null,
    format: raw.format ?? 'TV',
    status: raw.status ?? 'UNKNOWN',
    episodes: raw.episodes ?? null,
    duration: raw.duration ?? null,
    season: raw.season ?? null,
    seasonYear: raw.seasonYear ?? null,
    startDate: raw.startDate,
    averageScore: raw.averageScore ?? null,
    popularity: raw.popularity ?? 0,
    genres: raw.genres ?? [],
    studios: (raw.studios?.nodes ?? []).map((s: any) => s.name),
    tags: (raw.tags ?? []).slice(0, 24).map((t: any) => ({
      name: t.name,
      rank: t.rank,
      isMediaSpoiler: Boolean(t.isMediaSpoiler),
    })),
    trailer: raw.trailer?.site === 'youtube' ? raw.trailer : null,
    nextAiringEpisode: raw.nextAiringEpisode ?? null,
    externalLinks: links,
    characters: (raw.characters?.edges ?? []).map((edge: any) => ({
      id: edge.node?.id,
      name: edge.node?.name?.full ?? 'Unknown',
      role: edge.role ?? 'SUPPORTING',
      image: edge.node?.image?.large ?? '',
      voiceActor: edge.voiceActors?.[0]
        ? {
            name: edge.voiceActors[0].name?.full ?? '',
            language: edge.voiceActors[0].languageV2 ?? 'Japanese',
            image: edge.voiceActors[0].image?.large ?? '',
          }
        : undefined,
    })),
    relations: (raw.relations?.edges ?? [])
      .filter((e: any) => e.node?.type === 'ANIME')
      .map((e: any) => ({
        id: e.node.id,
        relationType: e.relationType,
        title: e.node.title,
        format: e.node.format ?? 'TV',
        status: e.node.status ?? 'UNKNOWN',
        coverImage: e.node.coverImage?.large ?? '',
        averageScore: e.node.averageScore ?? null,
      })),
    recommendations: (raw.recommendations?.nodes ?? [])
      .map((n: any) => n.mediaRecommendation)
      .filter(Boolean)
      .map((m: any) => normalizeMedia(m)),
    hasDub: links.some((l: any) =>
      ['Crunchyroll', 'Netflix', 'Hulu', 'HIDIVE', 'Amazon Prime Video'].includes(
        l.site,
      ),
    ),
  };
}

async function queryAniList<T>(
  query: string,
  variables: Record<string, unknown>,
  cacheKey: string,
): Promise<T> {
  const hit = cache.get(cacheKey);
  if (hit && hit.expires > Date.now()) {
    return hit.data as T;
  }

  const response = await fetch(ANILIST_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!response.ok) {
    throw new Error(`AniList HTTP ${response.status}`);
  }

  const json = await response.json();
  if (json.errors?.length) {
    throw new Error(json.errors[0].message);
  }

  cache.set(cacheKey, { expires: Date.now() + CACHE_TTL_MS, data: json.data });
  return json.data as T;
}

export interface HomeData {
  hero: AnimeMedia[];
  airing: AnimeMedia[];
  popular: AnimeMedia[];
  upcoming: AnimeMedia[];
  trending: AnimeMedia[];
  schedule: ScheduleItem[];
  fromFallback: boolean;
}

export async function fetchHomeData(): Promise<HomeData> {
  const nowSec = Math.floor(Date.now() / 1000);
  const startOfDay = nowSec - 12 * 3600;
  const endOfWeek = nowSec + 7 * 86400;

  const query = `
    query HomeData($start: Int, $end: Int) {
      trending: Page(page: 1, perPage: 10) {
        media(type: ANIME, sort: TRENDING_DESC, isAdult: false) {
          ${MEDIA_CARD_FIELDS}
        }
      }
      airing: Page(page: 1, perPage: 12) {
        media(type: ANIME, status: RELEASING, sort: POPULARITY_DESC, isAdult: false) {
          ${MEDIA_CARD_FIELDS}
        }
      }
      popular: Page(page: 1, perPage: 12) {
        media(type: ANIME, sort: SCORE_DESC, isAdult: false) {
          ${MEDIA_CARD_FIELDS}
        }
      }
      upcoming: Page(page: 1, perPage: 12) {
        media(type: ANIME, status: NOT_YET_RELEASED, sort: POPULARITY_DESC, isAdult: false) {
          ${MEDIA_CARD_FIELDS}
        }
      }
      schedule: Page(page: 1, perPage: 50) {
        airingSchedules(airingAt_greater: $start, airingAt_lesser: $end, sort: TIME) {
          id
          airingAt
          episode
          media {
            ${MEDIA_CARD_FIELDS}
          }
        }
      }
    }
  `;

  try {
    const data = await queryAniList<any>(
      query,
      { start: startOfDay, end: endOfWeek },
      'home-data-v1',
    );
    const trending = (data.trending?.media ?? []).map(normalizeMedia);
    const airing = (data.airing?.media ?? []).map(normalizeMedia);
    const popular = (data.popular?.media ?? []).map(normalizeMedia);
    const upcoming = (data.upcoming?.media ?? []).map(normalizeMedia);
    const schedule = (data.schedule?.airingSchedules ?? [])
      .filter((s: any) => s.media)
      .map((s: any) => ({
        id: s.id,
        airingAt: s.airingAt,
        episode: s.episode,
        media: normalizeMedia(s.media),
      }));

    return {
      hero: trending.slice(0, 6),
      trending,
      airing,
      popular,
      upcoming,
      schedule,
      fromFallback: false,
    };
  } catch {
    return {
      hero: FALLBACK_ANIME.slice(0, 5),
      trending: FALLBACK_ANIME,
      airing: FALLBACK_ANIME.filter((a) => a.status === 'RELEASING'),
      popular: FALLBACK_ANIME,
      upcoming: FALLBACK_ANIME.filter((a) => a.status === 'NOT_YET_RELEASED'),
      schedule: getFallbackSchedule(),
      fromFallback: true,
    };
  }
}

export interface SearchFilters {
  query?: string;
  genre?: string;
  year?: number | '';
  season?: string;
  format?: string;
  status?: string;
  sort?: string;
  page?: number;
  perPage?: number;
}

export async function searchAnime(
  filters: SearchFilters,
): Promise<{ items: AnimeMedia[]; total: number }> {
  const query = `
    query SearchAnime(
      $page: Int,
      $perPage: Int,
      $search: String,
      $genre: String,
      $year: Int,
      $season: MediaSeason,
      $format: MediaFormat,
      $status: MediaStatus,
      $sort: [MediaSort]
    ) {
      Page(page: $page, perPage: $perPage) {
        pageInfo {
          total
        }
        media(
          type: ANIME,
          isAdult: false,
          search: $search,
          genre: $genre,
          seasonYear: $year,
          season: $season,
          format: $format,
          status: $status,
          sort: $sort
        ) {
          ${MEDIA_CARD_FIELDS}
        }
      }
    }
  `;

  const variables: Record<string, unknown> = {
    page: filters.page ?? 1,
    perPage: filters.perPage ?? 24,
    sort: [filters.sort || 'POPULARITY_DESC'],
  };
  if (filters.query?.trim()) variables.search = filters.query.trim();
  if (filters.genre) variables.genre = filters.genre;
  if (filters.year) variables.year = Number(filters.year);
  if (filters.season) variables.season = filters.season;
  if (filters.format) variables.format = filters.format;
  if (filters.status) variables.status = filters.status;

  try {
    const data = await queryAniList<any>(
      query,
      variables,
      `search-${JSON.stringify(variables)}`,
    );
    return {
      items: (data.Page?.media ?? []).map(normalizeMedia),
      total: data.Page?.pageInfo?.total ?? 0,
    };
  } catch {
    const q = filters.query?.trim().toLowerCase() ?? '';
    const filtered = FALLBACK_ANIME.filter((a) => {
      const matchQuery =
        !q ||
        a.title.romaji.toLowerCase().includes(q) ||
        (a.title.english ?? '').toLowerCase().includes(q);
      const matchGenre = !filters.genre || a.genres.includes(filters.genre);
      const matchFormat = !filters.format || a.format === filters.format;
      const matchStatus = !filters.status || a.status === filters.status;
      return matchQuery && matchGenre && matchFormat && matchStatus;
    });
    return { items: filtered, total: filtered.length };
  }
}

export async function fetchAnimeById(id: number): Promise<AnimeMedia> {
  const query = `
    query AnimeDetails($id: Int) {
      Media(id: $id, type: ANIME) {
        ${MEDIA_CARD_FIELDS}
        tags {
          name
          rank
          isMediaSpoiler
        }
        characters(page: 1, perPage: 12, sort: [ROLE, RELEVANCE]) {
          edges {
            role
            node {
              id
              name {
                full
              }
              image {
                large
              }
            }
            voiceActors(language: JAPANESE, sort: RELEVANCE) {
              name {
                full
              }
              languageV2
              image {
                large
              }
            }
          }
        }
        relations {
          edges {
            relationType
            node {
              id
              type
              format
              status
              averageScore
              title {
                romaji
                english
                native
              }
              coverImage {
                large
              }
            }
          }
        }
        recommendations(page: 1, perPage: 10, sort: RATING_DESC) {
          nodes {
            mediaRecommendation {
              ${MEDIA_CARD_FIELDS}
            }
          }
        }
      }
    }
  `;

  try {
    const data = await queryAniList<any>(query, { id }, `anime-${id}`);
    return normalizeMedia(data.Media);
  } catch {
    const local = FALLBACK_ANIME.find((a) => a.id === id);
    if (local) return local;
    throw new Error('Could not load anime details');
  }
}
