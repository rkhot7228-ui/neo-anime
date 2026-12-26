import { useMemo, useState } from 'react';
import {
  Check,
  Compass,
  Play,
  Plus,
  Sparkles,
  Star,
  Wand2,
} from 'lucide-react';
import type {
  AnimeMedia,
  TitleLanguage,
  UILanguage,
  WatchlistEntry,
} from '../types/anime';
import { formatScore, getAnimeTitle, UI_TRANSLATIONS } from '../utils/i18n';

interface RecommendPageProps {
  allAnime: AnimeMedia[];
  watchlist: WatchlistEntry[];
  watchlistMap: Map<number, WatchlistEntry>;
  titleLang: TitleLanguage;
  uiLang: UILanguage;
  onOpenDetails: (anime: AnimeMedia) => void;
  onWatchTrailer: (anime: AnimeMedia) => void;
  onQuickAdd: (anime: AnimeMedia) => void;
}

type MoodChoice =
  | 'any'
  | 'Action'
  | 'Slice of Life'
  | 'Psychological'
  | 'Drama'
  | 'Fantasy'
  | 'Sci-Fi'
  | 'Comedy';

type LengthChoice = 'any' | 'short' | 'medium' | 'long' | 'movie';
type FinishChoice = 'any' | 'finished' | 'dub';

const MOODS: Array<{ id: MoodChoice; label: string }> = [
  { id: 'any', label: 'Any Mood' },
  { id: 'Action', label: 'Hype Battles' },
  { id: 'Slice of Life', label: 'Cozy & Healing' },
  { id: 'Psychological', label: 'Mind-Bending' },
  { id: 'Drama', label: 'Deep Emotion' },
  { id: 'Fantasy', label: 'Epic Fantasy' },
  { id: 'Sci-Fi', label: 'Cyber / Sci-Fi' },
  { id: 'Comedy', label: 'Laugh-Out-Loud' },
];

const LENGTHS: Array<{ id: LengthChoice; label: string }> = [
  { id: 'any', label: 'Any Length' },
  { id: 'short', label: 'Weekend Binge (≤ 13 eps)' },
  { id: 'medium', label: 'Standard (14–26 eps)' },
  { id: 'long', label: 'Long Journey (27+ eps)' },
  { id: 'movie', label: 'Movie' },
];

export function RecommendPage({
  allAnime,
  watchlist,
  watchlistMap,
  titleLang,
  uiLang,
  onOpenDetails,
  onWatchTrailer,
  onQuickAdd,
}: RecommendPageProps) {
  const t = UI_TRANSLATIONS[uiLang];
  const [mood, setMood] = useState<MoodChoice>('any');
  const [length, setLength] = useState<LengthChoice>('any');
  const [preference, setPreference] = useState<FinishChoice>('any');

  const uniquePool = useMemo(() => {
    const map = new Map<number, AnimeMedia>();
    for (const a of allAnime) {
      if (!map.has(a.id)) map.set(a.id, a);
    }
    return Array.from(map.values());
  }, [allAnime]);

  // Top genres from user's watchlist
  const favoriteGenres = useMemo(() => {
    const counts = new Map<string, number>();
    for (const e of watchlist) {
      const weight = e.score >= 7 ? 2 : 1;
      for (const g of e.anime.genres) {
        counts.set(g, (counts.get(g) ?? 0) + weight);
      }
    }
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([g]) => g);
  }, [watchlist]);

  const suggestions = useMemo(() => {
    return uniquePool
      .filter((a) => {
        if (mood !== 'any' && !a.genres.includes(mood)) return false;
        if (length === 'movie' && a.format !== 'MOVIE') return false;
        if (length === 'short' && (!a.episodes || a.episodes > 13 || a.format === 'MOVIE'))
          return false;
        if (
          length === 'medium' &&
          (!a.episodes || a.episodes < 14 || a.episodes > 26)
        )
          return false;
        if (length === 'long' && (!a.episodes || a.episodes < 27)) return false;
        if (preference === 'finished' && a.status !== 'FINISHED') return false;
        if (preference === 'dub' && !a.hasDub) return false;
        return true;
      })
      .map((a) => {
        const reasons: string[] = [];
        const matchedFav = a.genres.filter((g) => favoriteGenres.includes(g));
        if (matchedFav.length) {
          reasons.push(`Matches your ${matchedFav.join(' + ')} taste`);
        }
        if ((a.averageScore ?? 0) >= 85) {
          reasons.push(`Top-rated (★ ${formatScore(a.averageScore)})`);
        }
        if (a.status === 'FINISHED' && a.episodes && a.episodes <= 13) {
          reasons.push(`Easy ${a.episodes}-ep complete binge`);
        } else if (a.status === 'FINISHED') {
          reasons.push('Complete story (no waiting)');
        }
        if (a.trailer?.id) {
          reasons.push('1080p Trailer ready');
        }
        if (!reasons.length) {
          reasons.push(a.genres.slice(0, 2).join(' · ') || 'Popular pick');
        }
        return { anime: a, reason: reasons.slice(0, 2).join(' · ') };
      })
      .sort((a, b) => (b.anime.averageScore ?? 0) - (a.anime.averageScore ?? 0));
  }, [uniquePool, mood, length, preference, favoriteGenres]);

  const applyStarterPack = (
    pack: 'beginner' | 'weekend' | 'masterpiece' | 'scifi',
  ) => {
    if (pack === 'beginner') {
      setMood('Action');
      setLength('short');
      setPreference('dub');
    } else if (pack === 'weekend') {
      setMood('any');
      setLength('short');
      setPreference('finished');
    } else if (pack === 'masterpiece') {
      setMood('any');
      setLength('any');
      setPreference('finished');
    } else {
      setMood('Sci-Fi');
      setLength('any');
      setPreference('any');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Interactive Decision Helper */}
      <section className="liquid-glass" style={{ borderRadius: 22, padding: 20 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
            marginBottom: 14,
          }}
        >
          <div>
            <h1 className="section-title">{t.suggestTitle}</h1>
            <p style={{ margin: '6px 0 0', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              {t.suggestSubtitle}
            </p>
          </div>

          {favoriteGenres.length > 0 && (
            <span
              className="liquid-pill"
              style={{
                padding: '6px 12px',
                borderRadius: 999,
                fontSize: '0.76rem',
                color: 'var(--accent)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <Sparkles size={13} />
              Your taste: {favoriteGenres.join(', ')}
            </span>
          )}
        </div>

        {/* Starter Packs */}
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 7 }}>
            Quick Starter Packs
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <button
              type="button"
              onClick={() => applyStarterPack('beginner')}
              className="liquid-pill"
              style={{ padding: '7px 13px', borderRadius: 10, fontSize: '0.78rem', color: 'var(--text-primary)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6 }}
            >
              <Wand2 size={13} color="var(--accent)" /> Best First Anime (Dub + Short)
            </button>
            <button
              type="button"
              onClick={() => applyStarterPack('weekend')}
              className="liquid-pill"
              style={{ padding: '7px 13px', borderRadius: 10, fontSize: '0.78rem', color: 'var(--text-primary)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6 }}
            >
              <Compass size={13} color="var(--accent)" /> Zero-Filler Weekend Binge
            </button>
            <button
              type="button"
              onClick={() => applyStarterPack('masterpiece')}
              className="liquid-pill"
              style={{ padding: '7px 13px', borderRadius: 10, fontSize: '0.78rem', color: 'var(--text-primary)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6 }}
            >
              <Star size={13} color="var(--gold)" /> Finished Masterpieces
            </button>
            <button
              type="button"
              onClick={() => applyStarterPack('scifi')}
              className="liquid-pill"
              style={{ padding: '7px 13px', borderRadius: 10, fontSize: '0.78rem', color: 'var(--text-primary)', cursor: 'pointer' }}
            >
              Cyberpunk &amp; Sci-Fi Picks
            </button>
          </div>
        </div>

        {/* 3-Step Filters */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 6 }}>
              1. How are you feeling?
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
              {MOODS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMood(m.id)}
                  className="liquid-pill"
                  style={{
                    padding: '6px 12px',
                    borderRadius: 999,
                    fontSize: '0.78rem',
                    fontWeight: mood === m.id ? 700 : 500,
                    cursor: 'pointer',
                    background: mood === m.id ? 'var(--accent)' : undefined,
                    color: mood === m.id ? 'var(--accent-fg)' : 'var(--text-primary)',
                  }}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 6 }}>
                2. Episode Length
              </div>
              <select
                value={length}
                onChange={(e) => setLength(e.target.value as LengthChoice)}
                className="liquid-glass-subtle"
                style={{
                  width: '100%',
                  height: 38,
                  borderRadius: 10,
                  padding: '0 10px',
                  color: 'var(--text-primary)',
                  background: 'rgba(14,17,24,0.85)',
                }}
              >
                {LENGTHS.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 6 }}>
                3. Extra Preference
              </div>
              <select
                value={preference}
                onChange={(e) => setPreference(e.target.value as FinishChoice)}
                className="liquid-glass-subtle"
                style={{
                  width: '100%',
                  height: 38,
                  borderRadius: 10,
                  padding: '0 10px',
                  color: 'var(--text-primary)',
                  background: 'rgba(14,17,24,0.85)',
                }}
              >
                <option value="any">Any (Sub, Dub, Airing, Finished)</option>
                <option value="finished">Finished Only (No Cliffhangers)</option>
                <option value="dub">Dubbed Available</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Suggested Results */}
      <section>
        <h2 className="section-title" style={{ marginBottom: 14 }}>
          {t.suggestedForYou} ({suggestions.length})
        </h2>

        {suggestions.length === 0 ? (
          <div
            className="liquid-glass-subtle"
            style={{ borderRadius: 16, padding: 28, textAlign: 'center', color: 'var(--text-muted)' }}
          >
            No exact match for that combination—try switching Episode Length or Mood to &quot;Any&quot;.
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
              gap: 12,
            }}
          >
            {suggestions.slice(0, 12).map(({ anime, reason }) => {
              const title = getAnimeTitle(anime, titleLang);
              const inList = watchlistMap.has(anime.id);
              return (
                <article
                  key={anime.id}
                  className="liquid-glass-subtle anime-card"
                  onClick={() => onOpenDetails(anime)}
                  style={{
                    padding: 12,
                    display: 'flex',
                    gap: 12,
                    cursor: 'pointer',
                  }}
                >
                  <img
                    src={anime.coverImage.large}
                    alt={title}
                    style={{
                      width: 78,
                      height: 112,
                      borderRadius: 10,
                      objectFit: 'cover',
                      flexShrink: 0,
                    }}
                  />
                  <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.73rem',
                            fontWeight: 700,
                            color: 'var(--gold)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 3,
                          }}
                        >
                          <Star size={11} fill="currentColor" />
                          {formatScore(anime.averageScore)}
                        </span>
                        <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                          {anime.format} · {anime.episodes ?? '?'} EPS
                        </span>
                      </div>

                      <h3
                        style={{
                          margin: '0 0 5px',
                          fontSize: '0.92rem',
                          fontWeight: 700,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {title}
                      </h3>

                      <div
                        style={{
                          fontSize: '0.74rem',
                          color: 'var(--accent)',
                          lineHeight: 1.35,
                        }}
                      >
                        {reason}
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                      {anime.trailer?.id && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onWatchTrailer(anime);
                          }}
                          className="btn-accent"
                          style={{
                            padding: '5px 10px',
                            borderRadius: 8,
                            fontSize: '0.74rem',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 4,
                          }}
                        >
                          <Play size={11} fill="currentColor" /> Trailer
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onQuickAdd(anime);
                        }}
                        className="liquid-pill"
                        style={{
                          padding: '5px 10px',
                          borderRadius: 8,
                          fontSize: '0.74rem',
                          color: inList ? 'var(--accent)' : 'var(--text-primary)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                          cursor: 'pointer',
                        }}
                      >
                        {inList ? <Check size={12} /> : <Plus size={12} />}
                        {inList ? 'Saved' : 'Watchlist'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
