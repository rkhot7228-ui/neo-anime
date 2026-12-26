import { useMemo, useState } from 'react';
import { Bookmark, Check, Info, Languages, Play, SkipForward, Star } from 'lucide-react';
import type { AnimeMedia, TitleLanguage, UILanguage, WatchlistEntry } from '../types/anime';
import { formatScore, getAnimeTitle, UI_TRANSLATIONS } from '../utils/i18n';

type TrailerLang = 'jp' | 'en' | 'hi' | 'es';

const TRAILER_LANGS: Array<{ id: TrailerLang; label: string; cc: string }> = [
  { id: 'jp', label: 'Original (JP)', cc: 'en' },
  { id: 'en', label: 'English CC', cc: 'en' },
  { id: 'hi', label: 'हिन्दी (Hindi CC)', cc: 'hi' },
  { id: 'es', label: 'Español CC', cc: 'es' },
];

interface TrailerFeedPageProps {
  allAnime: AnimeMedia[];
  titleLang: TitleLanguage;
  uiLang: UILanguage;
  watchlistMap: Map<number, WatchlistEntry>;
  onOpenDetails: (anime: AnimeMedia) => void;
  onQuickAdd: (anime: AnimeMedia) => void;
}

export function TrailerFeedPage({
  allAnime,
  titleLang,
  uiLang,
  watchlistMap,
  onOpenDetails,
  onQuickAdd,
}: TrailerFeedPageProps) {
  const [genreFilter, setGenreFilter] = useState('All');
  const [trailerLang, setTrailerLang] = useState<TrailerLang>('jp');
  const t = UI_TRANSLATIONS[uiLang];

  const withTrailers = useMemo(() => {
    const seen = new Set<number>();
    return allAnime.filter((a) => {
      if (!a.trailer?.id || seen.has(a.id)) return false;
      seen.add(a.id);
      return true;
    });
  }, [allAnime]);

  const genres = useMemo(() => {
    const set = new Set<string>();
    for (const a of withTrailers) {
      for (const g of a.genres) set.add(g);
    }
    return ['All', ...Array.from(set).sort()];
  }, [withTrailers]);

  const filtered = useMemo(() => {
    if (genreFilter === 'All') return withTrailers;
    return withTrailers.filter((a) => a.genres.includes(genreFilter));
  }, [withTrailers, genreFilter]);

  const [selectedId, setSelectedId] = useState<number | null>(null);
  const active =
    filtered.find((a) => a.id === selectedId) ?? filtered[0] ?? null;

  const nextTrailer = () => {
    if (!filtered.length || !active) return;
    const idx = filtered.findIndex((a) => a.id === active.id);
    const next = filtered[(idx + 1) % filtered.length];
    setSelectedId(next.id);
  };

  const inList = active ? watchlistMap.has(active.id) : false;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Cinema Theater Stage */}
      {active ? (
        <section className="liquid-glass" style={{ borderRadius: 22, padding: 18 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 10,
              marginBottom: 14,
            }}
          >
            <div>
              <h1 className="section-title">{t.trailerTheater}</h1>
              <p style={{ margin: '4px 0 0', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                Now playing official HD trailer for{' '}
                <strong style={{ color: 'var(--text-primary)' }}>
                  {getAnimeTitle(active, titleLang)}
                </strong>
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <button
                type="button"
                onClick={() => onQuickAdd(active)}
                className="btn-accent"
                style={{
                  height: 36,
                  padding: '0 14px',
                  borderRadius: 10,
                  fontSize: '0.8rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                {inList ? <Check size={14} /> : <Bookmark size={14} />}
                {inList ? t.inWatchlist : t.addToWatchlist}
              </button>

              <button
                type="button"
                onClick={() => onOpenDetails(active)}
                className="liquid-pill"
                style={{
                  height: 36,
                  padding: '0 13px',
                  borderRadius: 10,
                  color: 'var(--text-primary)',
                  fontSize: '0.8rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  cursor: 'pointer',
                }}
              >
                <Info size={14} /> {t.details}
              </button>

              <button
                type="button"
                onClick={nextTrailer}
                className="liquid-pill"
                style={{
                  height: 36,
                  padding: '0 13px',
                  borderRadius: 10,
                  color: 'var(--accent)',
                  fontWeight: 600,
                  fontSize: '0.8rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  cursor: 'pointer',
                }}
              >
                {t.nextTrailer} <SkipForward size={14} />
              </button>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 8,
              marginBottom: 12,
            }}
          >
            <span
              style={{
                fontSize: '0.76rem',
                color: 'var(--text-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
              }}
            >
              <Languages size={14} color="var(--accent)" />
              Trailer Language:
            </span>
            {TRAILER_LANGS.map((tl) => (
              <button
                key={tl.id}
                type="button"
                onClick={() => setTrailerLang(tl.id)}
                className="liquid-pill"
                style={{
                  padding: '5px 11px',
                  borderRadius: 999,
                  fontSize: '0.75rem',
                  fontWeight: trailerLang === tl.id ? 700 : 500,
                  cursor: 'pointer',
                  background: trailerLang === tl.id ? 'var(--accent)' : undefined,
                  color: trailerLang === tl.id ? 'var(--accent-fg)' : 'var(--text-primary)',
                }}
              >
                {tl.label}
              </button>
            ))}
          </div>

          <div
            style={{
              borderRadius: 16,
              overflow: 'hidden',
              aspectRatio: '16 / 9',
              background: '#000',
              border: '1px solid rgba(255,255,255,0.12)',
            }}
          >
            <iframe
              key={`${active.trailer!.id}-${trailerLang}`}
              title={`${getAnimeTitle(active, titleLang)} Official Trailer`}
              src={`https://www.youtube.com/embed/${active.trailer!.id}?rel=0&mute=0&enablejsapi=1&cc_load_policy=1&cc_lang_pref=${TRAILER_LANGS.find((l) => l.id === trailerLang)?.cc ?? 'en'}&hl=${TRAILER_LANGS.find((l) => l.id === trailerLang)?.cc ?? 'en'}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              style={{ width: '100%', height: '100%', border: 'none' }}
            />
          </div>
        </section>
      ) : (
        <div
          className="liquid-glass-subtle"
          style={{ borderRadius: 16, padding: 28, textAlign: 'center', color: 'var(--text-muted)' }}
        >
          No trailers available for this genre filter.
        </div>
      )}

      {/* Genre Filter Pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {genres.slice(0, 14).map((g) => {
          const isSelected = genreFilter === g;
          return (
            <button
              key={g}
              type="button"
              onClick={() => setGenreFilter(g)}
              className="liquid-pill"
              style={{
                padding: '6px 13px',
                borderRadius: 999,
                fontSize: '0.78rem',
                fontWeight: isSelected ? 700 : 500,
                cursor: 'pointer',
                background: isSelected ? 'var(--accent)' : undefined,
                color: isSelected ? 'var(--accent-fg)' : 'var(--text-primary)',
              }}
            >
              {g}
            </button>
          );
        })}
      </div>

      {/* All Trailers Queue Grid */}
      <section>
        <h2 className="section-title" style={{ marginBottom: 14 }}>
          {t.upNextTrailers} ({filtered.length})
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))',
            gap: 12,
          }}
        >
          {filtered.map((anime) => {
            const isPlaying = active?.id === anime.id;
            const title = getAnimeTitle(anime, titleLang);
            return (
              <button
                key={anime.id}
                type="button"
                onClick={() => setSelectedId(anime.id)}
                className="liquid-glass-subtle anime-card"
                style={{
                  padding: 0,
                  textAlign: 'left',
                  color: 'var(--text-primary)',
                  cursor: 'pointer',
                  borderColor: isPlaying ? 'var(--accent)' : undefined,
                }}
              >
                <div style={{ position: 'relative', aspectRatio: '16 / 9', overflow: 'hidden' }}>
                  <img
                    src={`https://i.ytimg.com/vi/${anime.trailer!.id}/hqdefault.jpg`}
                    alt={title}
                    loading="lazy"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(180deg, transparent 35%, rgba(6,7,10,0.88) 100%)',
                    }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      width: 42,
                      height: 42,
                      borderRadius: '50%',
                      background: isPlaying ? 'var(--accent)' : 'rgba(6,7,10,0.78)',
                      color: isPlaying ? 'var(--accent-fg)' : '#fff',
                      border: '1px solid rgba(255,255,255,0.25)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Play size={17} fill="currentColor" />
                  </span>
                  <span
                    style={{
                      position: 'absolute',
                      top: 8,
                      right: 8,
                      background: 'rgba(6,7,10,0.78)',
                      borderRadius: 999,
                      padding: '2px 7px',
                      fontSize: '0.7rem',
                      fontFamily: 'var(--font-mono)',
                      color: 'var(--gold)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 3,
                    }}
                  >
                    <Star size={10} fill="currentColor" />
                    {formatScore(anime.averageScore)}
                  </span>
                </div>

                <div style={{ padding: '10px 12px' }}>
                  <div
                    style={{
                      fontWeight: 600,
                      fontSize: '0.84rem',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {title}
                  </div>
                  <div
                    style={{
                      fontSize: '0.72rem',
                      color: 'var(--text-muted)',
                      fontFamily: 'var(--font-mono)',
                      marginTop: 2,
                    }}
                  >
                    {anime.format} · {anime.genres.slice(0, 2).join(', ')}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
