import { useEffect, useState } from 'react';
import { Filter, RotateCcw, Search } from 'lucide-react';
import { searchAnime } from '../services/anilist';
import type { AnimeMedia, TitleLanguage, WatchlistEntry } from '../types/anime';
import { AnimeCard } from './AnimeCard';

const GENRES = [
  'Action',
  'Adventure',
  'Comedy',
  'Drama',
  'Fantasy',
  'Horror',
  'Mecha',
  'Mystery',
  'Psychological',
  'Romance',
  'Sci-Fi',
  'Slice of Life',
  'Sports',
  'Supernatural',
  'Thriller',
];

interface SearchPageProps {
  initialQuery: string;
  titleLang: TitleLanguage;
  watchlistMap: Map<number, WatchlistEntry>;
  onOpenDetails: (anime: AnimeMedia) => void;
  onWatchTrailer: (anime: AnimeMedia) => void;
  onQuickAdd: (anime: AnimeMedia) => void;
}

export function SearchPage({
  initialQuery,
  titleLang,
  watchlistMap,
  onOpenDetails,
  onWatchTrailer,
  onQuickAdd,
}: SearchPageProps) {
  const [query, setQuery] = useState(initialQuery);
  const [genre, setGenre] = useState('');
  const [year, setYear] = useState<number | ''>('');
  const [format, setFormat] = useState('');
  const [status, setStatus] = useState('');
  const [sort, setSort] = useState('POPULARITY_DESC');
  const [items, setItems] = useState<AnimeMedia[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    let active = true;
    const timer = window.setTimeout(async () => {
      setLoading(true);
      try {
        const res = await searchAnime({
          query,
          genre,
          year,
          format,
          status,
          sort,
          perPage: 25,
        });
        if (active) {
          setItems(res.items);
          setTotal(res.total);
        }
      } finally {
        if (active) setLoading(false);
      }
    }, 240);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [query, genre, year, format, status, sort]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="liquid-glass" style={{ borderRadius: 18, padding: 18 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 14,
            flexWrap: 'wrap',
            gap: 10,
          }}
        >
          <h1 className="section-title">Explore All Anime</h1>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setGenre('');
              setYear('');
              setFormat('');
              setStatus('');
              setSort('POPULARITY_DESC');
            }}
            className="liquid-pill"
            style={{
              padding: '6px 12px',
              borderRadius: 9,
              color: 'var(--text-secondary)',
              fontSize: '0.78rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              cursor: 'pointer',
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: 10,
          }}
        >
          <label
            className="liquid-glass-subtle"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '0 12px',
              borderRadius: 10,
              height: 40,
            }}
          >
            <Search size={15} color="var(--accent)" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Title..."
              style={{
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: 'var(--text-primary)',
                width: '100%',
              }}
            />
          </label>

          <select
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            className="liquid-glass-subtle"
            style={{
              height: 40,
              borderRadius: 10,
              padding: '0 10px',
              color: 'var(--text-primary)',
              background: 'rgba(18,22,30,0.75)',
            }}
          >
            <option value="">All Genres</option>
            {GENRES.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>

          <select
            value={format}
            onChange={(e) => setFormat(e.target.value)}
            className="liquid-glass-subtle"
            style={{
              height: 40,
              borderRadius: 10,
              padding: '0 10px',
              color: 'var(--text-primary)',
              background: 'rgba(18,22,30,0.75)',
            }}
          >
            <option value="">All Formats</option>
            <option value="TV">TV</option>
            <option value="MOVIE">Movie</option>
            <option value="OVA">OVA</option>
            <option value="ONA">ONA</option>
            <option value="SPECIAL">Special</option>
          </select>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="liquid-glass-subtle"
            style={{
              height: 40,
              borderRadius: 10,
              padding: '0 10px',
              color: 'var(--text-primary)',
              background: 'rgba(18,22,30,0.75)',
            }}
          >
            <option value="">All Statuses</option>
            <option value="RELEASING">Airing Now</option>
            <option value="FINISHED">Finished</option>
            <option value="NOT_YET_RELEASED">Upcoming</option>
          </select>

          <input
            type="number"
            min={1970}
            max={2028}
            placeholder="Year (e.g. 2025)"
            value={year}
            onChange={(e) => setYear(e.target.value ? Number(e.target.value) : '')}
            className="liquid-glass-subtle"
            style={{
              height: 40,
              borderRadius: 10,
              padding: '0 12px',
              color: 'var(--text-primary)',
            }}
          />

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="liquid-glass-subtle"
            style={{
              height: 40,
              borderRadius: 10,
              padding: '0 10px',
              color: 'var(--text-primary)',
              background: 'rgba(18,22,30,0.75)',
            }}
          >
            <option value="POPULARITY_DESC">Sort: Popularity</option>
            <option value="SCORE_DESC">Sort: Top Rated</option>
            <option value="TRENDING_DESC">Sort: Trending</option>
            <option value="START_DATE_DESC">Sort: Newest</option>
          </select>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          fontSize: '0.82rem',
          fontFamily: 'var(--font-mono)',
          color: 'var(--text-secondary)',
        }}
      >
        <Filter size={14} color="var(--accent)" />
        {loading ? 'Loading catalog...' : `${total.toLocaleString()} results found`}
      </div>

      <div className="anime-grid">
        {items.map((anime) => (
          <AnimeCard
            key={anime.id}
            anime={anime}
            titleLang={titleLang}
            entry={watchlistMap.get(anime.id)}
            onOpenDetails={onOpenDetails}
            onWatchTrailer={onWatchTrailer}
            onQuickAdd={onQuickAdd}
          />
        ))}
      </div>
    </div>
  );
}
