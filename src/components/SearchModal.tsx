import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Search, Star, X } from 'lucide-react';
import { searchAnime } from '../services/anilist';
import type { AnimeMedia, TitleLanguage } from '../types/anime';
import { formatScore, getAnimeTitle } from '../utils/i18n';

interface SearchModalProps {
  open: boolean;
  trending: AnimeMedia[];
  titleLang: TitleLanguage;
  onClose: () => void;
  onSelectAnime: (anime: AnimeMedia) => void;
  onViewAllResults: (query: string) => void;
}

export function SearchModal({
  open,
  trending,
  titleLang,
  onClose,
  onSelectAnime,
  onViewAllResults,
}: SearchModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<AnimeMedia[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    if (!query.trim()) {
      setResults(trending.slice(0, 6));
      setTotal(trending.length);
      return;
    }

    const timer = window.setTimeout(async () => {
      setLoading(true);
      try {
        const res = await searchAnime({ query, perPage: 7 });
        setResults(res.items);
        setTotal(res.total);
      } finally {
        setLoading(false);
      }
    }, 260);

    return () => window.clearTimeout(timer);
  }, [query, open, trending]);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-label="Quick search anime"
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
      style={{ width: 'min(92vw, 640px)' }}
    >
      <div className="liquid-glass" style={{ borderRadius: 20, overflow: 'hidden' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '12px 16px',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <Search size={18} color="var(--accent)" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any anime..."
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: 'var(--text-primary)',
              fontSize: '0.96rem',
            }}
          />
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close search"
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
            }}
          >
            <X size={18} />
          </button>
        </div>

        <div style={{ padding: 12, maxHeight: '60vh', overflowY: 'auto' }}>
          <div
            style={{
              fontSize: '0.72rem',
              fontFamily: 'var(--font-mono)',
              color: 'var(--text-muted)',
              padding: '0 6px 8px',
              textTransform: 'uppercase',
            }}
          >
            {loading ? 'Searching...' : query.trim() ? 'Instant Results' : 'Trending Now'}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {results.map((anime) => (
              <button
                key={anime.id}
                type="button"
                onClick={() => {
                  onSelectAnime(anime);
                  onClose();
                }}
                className="liquid-glass-subtle"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: 8,
                  borderRadius: 12,
                  cursor: 'pointer',
                  textAlign: 'left',
                  color: 'var(--text-primary)',
                }}
              >
                <img
                  src={anime.coverImage.large}
                  alt={getAnimeTitle(anime, titleLang)}
                  style={{ width: 40, height: 54, borderRadius: 8, objectFit: 'cover' }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontWeight: 600,
                      fontSize: '0.88rem',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {getAnimeTitle(anime, titleLang)}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      gap: 10,
                      fontSize: '0.74rem',
                      fontFamily: 'var(--font-mono)',
                      color: 'var(--text-muted)',
                      marginTop: 2,
                    }}
                  >
                    <span>{anime.format}</span>
                    <span>{anime.seasonYear ?? 'TBA'}</span>
                    <span style={{ color: 'var(--gold)', display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                      <Star size={11} fill="currentColor" />
                      {formatScore(anime.averageScore)}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div
          style={{
            padding: '10px 14px',
            borderTop: '1px solid rgba(255,255,255,0.08)',
            display: 'flex',
            justifyContent: 'flex-end',
          }}
        >
          <button
            type="button"
            onClick={() => {
              onViewAllResults(query);
              onClose();
            }}
            className="btn-accent"
            style={{
              padding: '7px 14px',
              borderRadius: 10,
              fontSize: '0.8rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            View All Results ({total}) <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </dialog>
  );
}
