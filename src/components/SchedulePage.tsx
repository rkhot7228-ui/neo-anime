import { useMemo, useState } from 'react';
import { Calendar, Clock } from 'lucide-react';
import type { AnimeMedia, ScheduleItem, TitleLanguage } from '../types/anime';
import { getAnimeTitle } from '../utils/i18n';

interface SchedulePageProps {
  schedule: ScheduleItem[];
  titleLang: TitleLanguage;
  onOpenDetails: (anime: AnimeMedia) => void;
}

export function SchedulePage({
  schedule,
  titleLang,
  onOpenDetails,
}: SchedulePageProps) {
  const [selectedDayOffset, setSelectedDayOffset] = useState(0);
  const [audioFilter, setAudioFilter] = useState<'all' | 'sub' | 'dub'>('all');

  const days = useMemo(() => {
    const base = new Date();
    base.setHours(0, 0, 0, 0);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(base);
      d.setDate(base.getDate() + i);
      return {
        offset: i,
        label: d.toLocaleDateString([], { weekday: 'short' }).toUpperCase(),
        dateNum: d.getDate(),
        startSec: Math.floor(d.getTime() / 1000),
        endSec: Math.floor(d.getTime() / 1000) + 86400,
      };
    });
  }, []);

  const currentDay = days[selectedDayOffset];
  const filtered = schedule.filter((item) => {
    const inDay =
      item.airingAt >= currentDay.startSec && item.airingAt < currentDay.endSec;
    if (!inDay) return false;
    if (audioFilter === 'dub') return Boolean(item.media.hasDub);
    return true;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <section className="liquid-glass" style={{ borderRadius: 18, padding: 18 }}>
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
          <h1 className="section-title">Weekly Airing Schedule</h1>

          <div style={{ display: 'inline-flex', gap: 6 }}>
            {(['all', 'sub', 'dub'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setAudioFilter(mode)}
                className="liquid-pill"
                style={{
                  padding: '6px 12px',
                  borderRadius: 9,
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  background: audioFilter === mode ? 'var(--accent)' : undefined,
                  color: audioFilter === mode ? 'var(--accent-fg)' : 'var(--text-primary)',
                }}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4 }}>
          {days.map((d) => {
            const active = d.offset === selectedDayOffset;
            return (
              <button
                key={d.offset}
                type="button"
                onClick={() => setSelectedDayOffset(d.offset)}
                className="liquid-pill"
                style={{
                  minWidth: 74,
                  padding: '9px 12px',
                  borderRadius: 12,
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  background: active ? 'var(--accent)' : undefined,
                  color: active ? 'var(--accent-fg)' : 'var(--text-primary)',
                }}
              >
                <span style={{ fontSize: '0.7rem', fontWeight: 700 }}>{d.label}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1rem', fontWeight: 700 }}>
                  {d.dateNum}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {filtered.length === 0 ? (
        <div
          className="liquid-glass-subtle"
          style={{ borderRadius: 16, padding: 28, textAlign: 'center', color: 'var(--text-muted)' }}
        >
          No scheduled broadcasts found for this filter.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {filtered.map((item) => {
            const aired = item.airingAt * 1000 < Date.now();
            const timeStr = new Date(item.airingAt * 1000).toLocaleTimeString([], {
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
                  borderRadius: 14,
                  padding: 12,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  cursor: 'pointer',
                  textAlign: 'left',
                  color: 'var(--text-primary)',
                  opacity: aired ? 0.68 : 1,
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.86rem',
                    fontWeight: 700,
                    color: 'var(--accent)',
                    minWidth: 68,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 5,
                  }}
                >
                  <Clock size={13} />
                  {timeStr}
                </div>

                <img
                  src={item.media.coverImage.large}
                  alt={getAnimeTitle(item.media, titleLang)}
                  style={{
                    width: 44,
                    height: 60,
                    borderRadius: 8,
                    objectFit: 'cover',
                    filter: aired ? 'grayscale(45%)' : 'none',
                  }}
                />

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>
                    {getAnimeTitle(item.media, titleLang)}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 3 }}>
                    {item.media.genres.slice(0, 3).join(' · ')}
                  </div>
                </div>

                <span
                  className="liquid-pill"
                  style={{
                    padding: '4px 10px',
                    borderRadius: 9,
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: 'var(--text-primary)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                  }}
                >
                  <Calendar size={12} color="var(--accent)" />
                  EP {item.episode}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
