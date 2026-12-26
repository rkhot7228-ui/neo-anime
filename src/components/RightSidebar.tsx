import { useState } from 'react';
import { Calendar, ChevronRight, Star } from 'lucide-react';
import type { AnimeMedia, ScheduleItem, TitleLanguage, UILanguage } from '../types/anime';
import { formatScore, getAnimeTitle, UI_TRANSLATIONS } from '../utils/i18n';

interface RightSidebarProps {
  trending: AnimeMedia[];
  schedule: ScheduleItem[];
  titleLang: TitleLanguage;
  uiLang: UILanguage;
  onOpenDetails: (anime: AnimeMedia) => void;
  onOpenFullSchedule: () => void;
}

export function RightSidebar({
  trending,
  schedule,
  titleLang,
  uiLang,
  onOpenDetails,
  onOpenFullSchedule,
}: RightSidebarProps) {
  const [trendTab, setTrendTab] = useState<'day' | 'week' | 'month'>('day');
  const t = UI_TRANSLATIONS[uiLang];

  const trendingSlice =
    trendTab === 'day'
      ? trending.slice(0, 6)
      : trendTab === 'week'
        ? [...trending].reverse().slice(0, 6)
        : trending.slice(2, 8);

  return (
    <aside style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Top Trending */}
      <section className="liquid-glass" style={{ borderRadius: 18, padding: 16 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 12,
          }}
        >
          <h2 className="section-title" style={{ fontSize: '1.02rem' }}>
            {t.topTrending}
          </h2>

          <div
            style={{
              display: 'inline-flex',
              background: 'rgba(255,255,255,0.05)',
              borderRadius: 9,
              padding: 3,
              gap: 2,
            }}
          >
            {(['day', 'week', 'month'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setTrendTab(tab)}
                style={{
                  border: 'none',
                  borderRadius: 7,
                  padding: '4px 8px',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  background: trendTab === tab ? 'var(--accent)' : 'transparent',
                  color: trendTab === tab ? 'var(--accent-fg)' : 'var(--text-secondary)',
                }}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {trendingSlice.map((anime, idx) => (
            <button
              key={anime.id}
              type="button"
              onClick={() => onOpenDetails(anime)}
              className="liquid-glass-subtle"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: 8,
                borderRadius: 12,
                cursor: 'pointer',
                textAlign: 'left',
                color: 'var(--text-primary)',
                width: '100%',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 700,
                  fontSize: '1.1rem',
                  width: 26,
                  textAlign: 'center',
                  color: idx < 3 ? 'var(--accent)' : 'var(--text-muted)',
                  flexShrink: 0,
                }}
              >
                {String(idx + 1).padStart(2, '0')}
              </span>
              <img
                src={anime.coverImage.large}
                alt={getAnimeTitle(anime, titleLang)}
                style={{
                  width: 38,
                  height: 52,
                  borderRadius: 8,
                  objectFit: 'cover',
                  flexShrink: 0,
                }}
              />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontSize: '0.83rem',
                    fontWeight: 600,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    marginBottom: 3,
                  }}
                >
                  {getAnimeTitle(anime, titleLang)}
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: '0.72rem',
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <span style={{ color: 'var(--gold)', display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                    <Star size={11} fill="currentColor" />
                    {formatScore(anime.averageScore)}
                  </span>
                  <span>{anime.format}</span>
                  <span>{anime.episodes ? `${anime.episodes} EP` : 'TV'}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Schedule Widget */}
      <section className="liquid-glass" style={{ borderRadius: 18, padding: 16 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 12,
          }}
        >
          <h2 className="section-title" style={{ fontSize: '1.02rem' }}>
            {t.schedule}
          </h2>
          <button
            type="button"
            onClick={onOpenFullSchedule}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--accent)',
              fontSize: '0.78rem',
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 2,
              cursor: 'pointer',
            }}
          >
            Full Week <ChevronRight size={14} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {schedule.slice(0, 6).map((item) => {
            const dt = new Date(item.airingAt * 1000);
            const timeStr = dt.toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            });
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenDetails(item.media)}
                className="liquid-glass-subtle"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                  padding: '9px 11px',
                  borderRadius: 11,
                  cursor: 'pointer',
                  textAlign: 'left',
                  color: 'var(--text-primary)',
                  width: '100%',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 9, minWidth: 0 }}>
                  <Calendar size={14} color="var(--accent)" style={{ flexShrink: 0 }} />
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {getAnimeTitle(item.media, titleLang)}
                    </div>
                    <div
                      style={{
                        fontSize: '0.7rem',
                        color: 'var(--text-muted)',
                        fontFamily: 'var(--font-mono)',
                      }}
                    >
                      {timeStr} · EP {item.episode}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </aside>
  );
}
