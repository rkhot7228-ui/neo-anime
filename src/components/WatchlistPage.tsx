import { useRef, useState } from 'react';
import { Download, Plus, Trash2, Upload } from 'lucide-react';
import type {
  AnimeMedia,
  TitleLanguage,
  UILanguage,
  WatchlistEntry,
  WatchStatus,
} from '../types/anime';
import { getAnimeTitle, UI_TRANSLATIONS } from '../utils/i18n';

interface WatchlistPageProps {
  entries: WatchlistEntry[];
  titleLang: TitleLanguage;
  uiLang: UILanguage;
  onUpdateEntry: (
    anime: AnimeMedia,
    patch: Partial<Pick<WatchlistEntry, 'status' | 'progress' | 'score' | 'notes'>>,
  ) => void;
  onRemoveEntry: (animeId: number) => void;
  onImportEntries: (entries: WatchlistEntry[]) => void;
  onOpenDetails: (anime: AnimeMedia) => void;
}

export function WatchlistPage({
  entries,
  titleLang,
  uiLang,
  onUpdateEntry,
  onRemoveEntry,
  onImportEntries,
  onOpenDetails,
}: WatchlistPageProps) {
  const [filter, setFilter] = useState<'all' | WatchStatus>('all');
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const t = UI_TRANSLATIONS[uiLang];

  const filtered =
    filter === 'all' ? entries : entries.filter((e) => e.status === filter);

  // Anime DNA Stats
  const totalEpisodes = entries.reduce((acc, e) => acc + e.progress, 0);
  const totalHours = Math.round(
    entries.reduce((acc, e) => acc + e.progress * (e.anime.duration || 24), 0) / 60,
  );
  const rated = entries.filter((e) => e.score > 0);
  const avgScore = rated.length
    ? (rated.reduce((acc, e) => acc + e.score, 0) / rated.length).toFixed(1)
    : '—';

  const genreCounts = new Map<string, number>();
  for (const e of entries) {
    for (const g of e.anime.genres) {
      genreCounts.set(g, (genreCounts.get(g) ?? 0) + 1);
    }
  }
  const topGenre =
    [...genreCounts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? '—';

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(entries, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `neo-anime-watchlist-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (Array.isArray(parsed)) {
        onImportEntries(parsed);
      }
    } catch {
      // Ignore invalid JSON
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Anime DNA Stats */}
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
          <h1 className="section-title">{t.myWatchlist} & Anime DNA</h1>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              onClick={exportJson}
              className="liquid-pill"
              style={{
                padding: '7px 12px',
                borderRadius: 10,
                color: 'var(--text-primary)',
                fontSize: '0.78rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                cursor: 'pointer',
              }}
            >
              <Download size={14} /> Export JSON
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="liquid-pill"
              style={{
                padding: '7px 12px',
                borderRadius: 10,
                color: 'var(--text-primary)',
                fontSize: '0.78rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                cursor: 'pointer',
              }}
            >
              <Upload size={14} /> Import
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              hidden
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) void handleImport(file);
              }}
            />
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: 10,
          }}
        >
          {[
            { label: 'Total Anime', value: entries.length },
            { label: 'Episodes Watched', value: totalEpisodes },
            { label: 'Hours Watched', value: `${totalHours}h` },
            { label: 'Avg Rating', value: avgScore },
            { label: 'Top Genre', value: topGenre },
          ].map((stat) => (
            <div
              key={stat.label}
              className="liquid-glass-subtle"
              style={{ padding: '12px 14px', borderRadius: 12 }}
            >
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                {stat.label}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.3rem',
                  fontWeight: 700,
                  color: 'var(--accent)',
                  marginTop: 2,
                }}
              >
                {stat.value}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Status Filter Tabs */}
      <div
        role="tablist"
        aria-label="Watchlist filter"
        style={{
          display: 'flex',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          overflowX: 'auto',
        }}
      >
        {(
          ['all', 'watching', 'completed', 'plan_to_watch', 'on_hold', 'dropped'] as const
        ).map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={filter === tab}
            className="tab-btn"
            onClick={() => setFilter(tab)}
          >
            {tab === 'all' ? `All (${entries.length})` : t.statuses[tab]}
          </button>
        ))}
      </div>

      {/* Watchlist Rows */}
      {filtered.length === 0 ? (
        <div
          className="liquid-glass-subtle"
          style={{ borderRadius: 16, padding: 32, textAlign: 'center', color: 'var(--text-muted)' }}
        >
          No anime in this folder yet. Click <strong>+</strong> on any anime card to start tracking!
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {filtered.map((entry) => (
            <div
              key={entry.animeId}
              className="liquid-glass-subtle"
              style={{
                borderRadius: 14,
                padding: 12,
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: 14,
              }}
            >
              <img
                src={entry.anime.coverImage.large}
                alt={getAnimeTitle(entry.anime, titleLang)}
                onClick={() => onOpenDetails(entry.anime)}
                style={{
                  width: 52,
                  height: 72,
                  borderRadius: 9,
                  objectFit: 'cover',
                  cursor: 'pointer',
                }}
              />

              <div style={{ flex: '1 1 220px', minWidth: 0 }}>
                <button
                  type="button"
                  onClick={() => onOpenDetails(entry.anime)}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    color: 'var(--text-primary)',
                    fontWeight: 700,
                    fontSize: '0.94rem',
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  {getAnimeTitle(entry.anime, titleLang)}
                </button>
                <div
                  style={{
                    fontSize: '0.74rem',
                    color: 'var(--text-muted)',
                    fontFamily: 'var(--font-mono)',
                    marginTop: 3,
                  }}
                >
                  {entry.anime.format} · {entry.anime.episodes ?? '?'} EPS
                </div>
              </div>

              <select
                aria-label="Status"
                value={entry.status}
                onChange={(e) =>
                  onUpdateEntry(entry.anime, { status: e.target.value as WatchStatus })
                }
                style={{
                  height: 34,
                  borderRadius: 9,
                  padding: '0 8px',
                  background: 'rgba(12,15,22,0.85)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  color: 'var(--text-primary)',
                  fontSize: '0.78rem',
                }}
              >
                {Object.entries(t.statuses).map(([k, label]) => (
                  <option key={k} value={k}>
                    {label}
                  </option>
                ))}
              </select>

              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
                  EP {entry.progress}/{entry.anime.episodes ?? '?'}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateEntry(entry.anime, { progress: entry.progress + 1 })
                  }
                  className="liquid-pill"
                  style={{
                    height: 32,
                    padding: '0 9px',
                    borderRadius: 8,
                    color: 'var(--accent)',
                    fontWeight: 700,
                    fontFamily: 'var(--font-mono)',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 2,
                  }}
                >
                  <Plus size={13} />1
                </button>
              </div>

              <select
                aria-label="Personal score"
                value={entry.score}
                onChange={(e) =>
                  onUpdateEntry(entry.anime, { score: Number(e.target.value) })
                }
                style={{
                  height: 34,
                  borderRadius: 9,
                  padding: '0 8px',
                  background: 'rgba(12,15,22,0.85)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  color: 'var(--gold)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                }}
              >
                <option value={0}>Score: —</option>
                {[10, 9, 8, 7, 6, 5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>
                    ★ {n}/10
                  </option>
                ))}
              </select>

              <button
                type="button"
                aria-label="Remove from watchlist"
                onClick={() => onRemoveEntry(entry.animeId)}
                style={{
                  background: 'rgba(239,68,68,0.12)',
                  border: '1px solid rgba(239,68,68,0.35)',
                  color: '#fca5a5',
                  width: 34,
                  height: 34,
                  borderRadius: 9,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
