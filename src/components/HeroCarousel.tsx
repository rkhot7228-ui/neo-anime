import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Info, Play, Plus, Star, Check } from 'lucide-react';
import type { AnimeMedia, TitleLanguage, UILanguage, WatchlistEntry } from '../types/anime';
import { formatScore, getAnimeTitle, UI_TRANSLATIONS } from '../utils/i18n';

interface HeroCarouselProps {
  items: AnimeMedia[];
  titleLang: TitleLanguage;
  uiLang: UILanguage;
  watchlistMap: Map<number, WatchlistEntry>;
  onOpenDetails: (anime: AnimeMedia) => void;
  onWatchTrailer: (anime: AnimeMedia) => void;
  onQuickAdd: (anime: AnimeMedia) => void;
}

export function HeroCarousel({
  items,
  titleLang,
  uiLang,
  watchlistMap,
  onOpenDetails,
  onWatchTrailer,
  onQuickAdd,
}: HeroCarouselProps) {
  const [index, setIndex] = useState(0);
  const t = UI_TRANSLATIONS[uiLang];

  useEffect(() => {
    if (items.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [items.length]);

  if (!items.length) return null;
  const active = items[index % items.length];
  const inList = watchlistMap.has(active.id);
  const bg = active.bannerImage || active.coverImage.extraLarge || active.coverImage.large;

  return (
    <section
      className="liquid-glass"
      style={{
        position: 'relative',
        borderRadius: 22,
        overflow: 'hidden',
        minHeight: 330,
        display: 'flex',
        alignItems: 'flex-end',
      }}
    >
      {/* Backdrop Art */}
      <img
        src={bg}
        alt={getAnimeTitle(active, titleLang)}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: 0.48,
          filter: 'saturate(1.15)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(90deg, rgba(6,7,10,0.95) 0%, rgba(6,7,10,0.78) 52%, rgba(6,7,10,0.28) 100%), linear-gradient(180deg, rgba(6,7,10,0.15) 0%, rgba(6,7,10,0.92) 100%)',
        }}
      />

      {/* Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          padding: '28px 28px 26px',
          maxWidth: 660,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 8,
            marginBottom: 12,
          }}
        >
          <span
            className="liquid-pill"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              padding: '4px 10px',
              borderRadius: 999,
              fontSize: '0.78rem',
              fontFamily: 'var(--font-mono)',
              color: 'var(--gold)',
              fontWeight: 700,
            }}
          >
            <Star size={13} fill="currentColor" />
            {formatScore(active.averageScore)}
          </span>
          <span
            className="liquid-pill"
            style={{
              padding: '4px 10px',
              borderRadius: 999,
              fontSize: '0.75rem',
              fontFamily: 'var(--font-mono)',
              color: 'var(--text-primary)',
            }}
          >
            {active.format}
          </span>
          {active.seasonYear && (
            <span
              className="liquid-pill"
              style={{
                padding: '4px 10px',
                borderRadius: 999,
                fontSize: '0.75rem',
                fontFamily: 'var(--font-mono)',
                color: 'var(--text-secondary)',
              }}
            >
              {active.seasonYear}
            </span>
          )}
          {active.episodes && (
            <span
              className="liquid-pill"
              style={{
                padding: '4px 10px',
                borderRadius: 999,
                fontSize: '0.75rem',
                fontFamily: 'var(--font-mono)',
                color: 'var(--accent)',
              }}
            >
              {active.episodes} EPS
            </span>
          )}
        </div>

        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.6rem, 3vw, 2.45rem)',
            fontWeight: 700,
            margin: '0 0 10px',
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
          }}
        >
          {getAnimeTitle(active, titleLang)}
        </h1>

        <p
          style={{
            margin: '0 0 18px',
            color: 'var(--text-secondary)',
            fontSize: '0.92rem',
            lineHeight: 1.55,
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {active.description}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            onClick={() => onWatchTrailer(active)}
            className="btn-accent skew-cta"
            style={{
              height: 42,
              padding: '0 20px',
              borderRadius: 10,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              fontSize: '0.88rem',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
              <Play size={16} fill="currentColor" />
              {t.watchTrailer}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onQuickAdd(active)}
            className="liquid-pill skew-cta"
            style={{
              height: 42,
              padding: '0 18px',
              borderRadius: 10,
              color: inList ? 'var(--accent)' : 'var(--text-primary)',
              fontWeight: 600,
              fontSize: '0.88rem',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
              {inList ? <Check size={16} /> : <Plus size={16} />}
              {inList ? t.inWatchlist : t.addToWatchlist}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onOpenDetails(active)}
            className="liquid-pill skew-cta"
            style={{
              height: 42,
              padding: '0 18px',
              borderRadius: 10,
              color: 'var(--text-primary)',
              fontWeight: 600,
              fontSize: '0.88rem',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
              <Info size={16} />
              {t.details}
            </span>
          </button>
        </div>
      </div>

      {/* Controls & Dots */}
      <div
        style={{
          position: 'absolute',
          right: 20,
          bottom: 20,
          zIndex: 3,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <div style={{ display: 'flex', gap: 6, marginRight: 6 }}>
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-label={`Slide ${i + 1}`}
              onClick={() => setIndex(i)}
              style={{
                width: i === index ? 22 : 8,
                height: 8,
                borderRadius: 999,
                border: 'none',
                background: i === index ? 'var(--accent)' : 'rgba(255,255,255,0.28)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            />
          ))}
        </div>

        <button
          type="button"
          aria-label="Previous featured anime"
          onClick={() => setIndex((prev) => (prev - 1 + items.length) % items.length)}
          className="liquid-pill"
          style={{
            width: 34,
            height: 34,
            borderRadius: 10,
            color: 'var(--text-primary)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <ChevronLeft size={16} />
        </button>
        <button
          type="button"
          aria-label="Next featured anime"
          onClick={() => setIndex((prev) => (prev + 1) % items.length)}
          className="liquid-pill"
          style={{
            width: 34,
            height: 34,
            borderRadius: 10,
            color: 'var(--text-primary)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </section>
  );
}
