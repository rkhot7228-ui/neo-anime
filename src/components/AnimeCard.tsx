import { Check, Play, Plus, Star } from 'lucide-react';
import type { AnimeMedia, TitleLanguage, WatchlistEntry } from '../types/anime';
import { formatScore, getAnimeTitle } from '../utils/i18n';

interface AnimeCardProps {
  anime: AnimeMedia;
  titleLang: TitleLanguage;
  entry?: WatchlistEntry;
  onOpenDetails: (anime: AnimeMedia) => void;
  onWatchTrailer?: (anime: AnimeMedia) => void;
  onQuickAdd: (anime: AnimeMedia) => void;
}

export function AnimeCard({
  anime,
  titleLang,
  entry,
  onOpenDetails,
  onWatchTrailer,
  onQuickAdd,
}: AnimeCardProps) {
  const title = getAnimeTitle(anime, titleLang);
  const score = formatScore(anime.averageScore);
  const epLabel = anime.episodes ? `${anime.episodes} EPS` : 'ONGOING';

  return (
    <article
      className="liquid-glass-subtle anime-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        cursor: 'pointer',
      }}
      onClick={() => onOpenDetails(anime)}
    >
      {/* Poster */}
      <div style={{ position: 'relative', aspectRatio: '3 / 4.2', overflow: 'hidden' }}>
        <img
          src={anime.coverImage.large || anime.coverImage.extraLarge}
          alt={title}
          loading="lazy"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />

        {/* Top-left Score Pill */}
        <span
          style={{
            position: 'absolute',
            top: 8,
            left: 8,
            background: 'rgba(6, 7, 10, 0.78)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: 999,
            padding: '3px 8px',
            fontSize: '0.73rem',
            fontFamily: 'var(--font-mono)',
            fontWeight: 700,
            color: 'var(--gold)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
          }}
        >
          <Star size={11} fill="currentColor" />
          {score}
        </span>

        {/* Top-right Quick Controls (Trailer + Watchlist) */}
        <div
          style={{
            position: 'absolute',
            top: 8,
            right: 8,
            display: 'flex',
            gap: 5,
          }}
        >
          {anime.trailer?.id && onWatchTrailer && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onWatchTrailer(anime);
              }}
              aria-label="Watch 1080p trailer"
              title="Watch 1080p trailer"
              style={{
                width: 30,
                height: 30,
                borderRadius: 9,
                border: '1px solid rgba(var(--accent-rgb), 0.65)',
                background: 'rgba(6, 7, 10, 0.8)',
                color: 'var(--accent)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                backdropFilter: 'blur(8px)',
              }}
            >
              <Play size={13} fill="currentColor" />
            </button>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onQuickAdd(anime);
            }}
            aria-label={entry ? 'In watchlist' : 'Add to watchlist'}
            title={entry ? 'In watchlist' : 'Add to watchlist'}
            style={{
              width: 30,
              height: 30,
              borderRadius: 9,
              border: entry
                ? '1px solid var(--accent)'
                : '1px solid rgba(255,255,255,0.2)',
              background: entry ? 'var(--accent)' : 'rgba(6, 7, 10, 0.76)',
              color: entry ? 'var(--accent-fg)' : '#fff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              backdropFilter: 'blur(8px)',
            }}
          >
            {entry ? <Check size={14} strokeWidth={2.8} /> : <Plus size={15} />}
          </button>
        </div>

        {/* Bottom Episode / Sub Badge */}
        <div
          style={{
            position: 'absolute',
            left: 8,
            right: 8,
            bottom: 8,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <span
            style={{
              background: 'rgba(6, 7, 10, 0.78)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: 7,
              padding: '2px 7px',
              fontSize: '0.7rem',
              fontFamily: 'var(--font-mono)',
              color: 'var(--text-primary)',
            }}
          >
            {entry ? `${entry.progress}/${anime.episodes ?? '?'}` : epLabel}
          </span>
          {anime.hasDub && (
            <span
              style={{
                background: 'rgba(var(--accent-rgb), 0.2)',
                border: '1px solid rgba(var(--accent-rgb), 0.45)',
                borderRadius: 7,
                padding: '2px 6px',
                fontSize: '0.66rem',
                fontFamily: 'var(--font-mono)',
                fontWeight: 700,
                color: 'var(--accent)',
              }}
            >
              DUB
            </span>
          )}
        </div>
      </div>

      {/* Title & Meta */}
      <div style={{ padding: '10px 11px 12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              flexShrink: 0,
              background:
                anime.status === 'RELEASING'
                  ? 'var(--accent)'
                  : anime.status === 'NOT_YET_RELEASED'
                    ? '#38bdf8'
                    : '#94a3b8',
            }}
          />
          <h3
            style={{
              margin: 0,
              fontSize: '0.86rem',
              fontWeight: 600,
              lineHeight: 1.25,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {title}
          </h3>
        </div>
        <div
          style={{
            fontSize: '0.74rem',
            color: 'var(--text-muted)',
            fontFamily: 'var(--font-mono)',
          }}
        >
          {anime.format}
          {anime.duration ? ` · ${anime.duration}m` : ''}
          {anime.seasonYear ? ` · ${anime.seasonYear}` : ''}
        </div>
      </div>
    </article>
  );
}
