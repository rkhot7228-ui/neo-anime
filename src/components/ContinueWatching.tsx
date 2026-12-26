import { Clock, Plus } from 'lucide-react';
import type { AnimeMedia, TitleLanguage, UILanguage, WatchlistEntry } from '../types/anime';
import { formatCountdown, getAnimeTitle, UI_TRANSLATIONS } from '../utils/i18n';

interface ContinueWatchingProps {
  entries: WatchlistEntry[];
  titleLang: TitleLanguage;
  uiLang: UILanguage;
  onIncrement: (animeId: number) => void;
  onOpenDetails: (anime: AnimeMedia) => void;
}

export function ContinueWatching({
  entries,
  titleLang,
  uiLang,
  onIncrement,
  onOpenDetails,
}: ContinueWatchingProps) {
  const t = UI_TRANSLATIONS[uiLang];
  const active = entries.filter((e) => e.status === 'watching').slice(0, 6);

  if (!active.length) return null;

  return (
    <section style={{ marginTop: 22 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 12,
        }}
      >
        <h2 className="section-title">{t.continueWatching}</h2>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: 12,
        }}
      >
        {active.map((entry) => {
          const total = entry.anime.episodes || 12;
          const pct = Math.min(100, Math.round((entry.progress / total) * 100));
          const title = getAnimeTitle(entry.anime, titleLang);

          return (
            <div
              key={entry.animeId}
              className="liquid-glass-subtle"
              onClick={() => onOpenDetails(entry.anime)}
              style={{
                borderRadius: 14,
                padding: 10,
                display: 'flex',
                alignItems: 'center',
                gap: 11,
                cursor: 'pointer',
              }}
            >
              <img
                src={entry.anime.coverImage.large}
                alt={title}
                style={{
                  width: 48,
                  height: 64,
                  borderRadius: 9,
                  objectFit: 'cover',
                  flexShrink: 0,
                }}
              />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontWeight: 600,
                    fontSize: '0.86rem',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    marginBottom: 4,
                  }}
                >
                  {title}
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: '0.73rem',
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--text-secondary)',
                    marginBottom: 6,
                  }}
                >
                  <span>
                    EP {entry.progress} / {entry.anime.episodes ?? '?'}
                  </span>
                  {entry.anime.nextAiringEpisode && (
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 3,
                        color: 'var(--accent)',
                      }}
                    >
                      <Clock size={11} />
                      {formatCountdown(entry.anime.nextAiringEpisode.timeUntilAiring)}
                    </span>
                  )}
                </div>
                <div
                  style={{
                    height: 5,
                    borderRadius: 999,
                    background: 'rgba(255,255,255,0.1)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${pct}%`,
                      height: '100%',
                      background: 'var(--accent)',
                      borderRadius: 999,
                      transition: 'width 0.2s ease',
                    }}
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onIncrement(entry.animeId);
                }}
                className="liquid-pill"
                title="Mark next episode watched"
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 10,
                  color: 'var(--accent)',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 700,
                  fontSize: '0.76rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
              >
                <Plus size={14} />1
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
