import { useEffect, useRef, useState } from 'react';
import {
  Check,
  ExternalLink,
  Eye,
  EyeOff,
  Play,
  Plus,
  Share2,
  Star,
  X,
} from 'lucide-react';
import { fetchAnimeById } from '../services/anilist';
import type {
  AnimeMedia,
  TitleLanguage,
  UILanguage,
  WatchlistEntry,
  WatchStatus,
} from '../types/anime';
import { formatScore, getAnimeTitle, UI_TRANSLATIONS } from '../utils/i18n';

interface AnimeDetailsModalProps {
  anime: AnimeMedia | null;
  autoPlayTrailer?: boolean;
  titleLang: TitleLanguage;
  uiLang: UILanguage;
  entry?: WatchlistEntry;
  onClose: () => void;
  onUpsertWatchlist: (
    anime: AnimeMedia,
    patch: Partial<Pick<WatchlistEntry, 'status' | 'progress' | 'score' | 'notes'>>,
  ) => void;
  onSelectAnime: (anime: AnimeMedia) => void;
}

export function AnimeDetailsModal({
  anime,
  autoPlayTrailer = false,
  titleLang,
  uiLang,
  entry,
  onClose,
  onUpsertWatchlist,
  onSelectAnime,
}: AnimeDetailsModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [fullAnime, setFullAnime] = useState<AnimeMedia | null>(anime);
  const [activeTab, setActiveTab] = useState<'overview' | 'cast' | 'recommendations'>('overview');
  const [showSpoilers, setShowSpoilers] = useState(false);
  const [showTrailer, setShowTrailer] = useState(false);
  const [trailerLang, setTrailerLang] = useState<'jp' | 'en' | 'hi' | 'es'>('jp');
  const [copied, setCopied] = useState(false);
  const t = UI_TRANSLATIONS[uiLang];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (anime) {
      setFullAnime(anime);
      setActiveTab('overview');
      setShowTrailer(Boolean(autoPlayTrailer && anime.trailer?.id));
      setShowSpoilers(false);
      if (!dialog.open) {
        dialog.showModal();
      }
      fetchAnimeById(anime.id)
        .then((detailed) => {
          setFullAnime(detailed);
          if (autoPlayTrailer && detailed.trailer?.id) {
            setShowTrailer(true);
          }
        })
        .catch(() => {});
    } else {
      setShowTrailer(false);
      setFullAnime(null);
      if (dialog.open) {
        dialog.close();
      }
    }
  }, [anime, autoPlayTrailer]);

  // Light-dismiss fallback for browsers without closedby="any"
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;
    const onClick = (e: MouseEvent) => {
      if (e.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      const inside =
        r.top <= e.clientY &&
        e.clientY <= r.top + r.height &&
        r.left <= e.clientX &&
        e.clientX <= r.left + r.width;
      if (!inside) dialog.close();
    };
    dialog.addEventListener('click', onClick);
    return () => dialog.removeEventListener('click', onClick);
  }, []);

  const data = fullAnime;
  const title = data ? getAnimeTitle(data, titleLang) : '';
  const secondaryTitle = data
    ? titleLang === 'en'
      ? data.title.romaji
      : data.title.english || data.title.native
    : '';

  const visibleTags = (data?.tags ?? []).filter(
    (tag) => showSpoilers || !tag.isMediaSpoiler,
  );
  const spoilerCount = (data?.tags ?? []).filter((tag) => tag.isMediaSpoiler).length;

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="anime-details-title"
      onClose={() => {
        setShowTrailer(false);
        setFullAnime(null);
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
      style={{ width: 'min(94vw, 980px)' }}
    >
      {data && (
        <div
          className="liquid-glass"
          style={{
            borderRadius: 22,
            overflow: 'hidden',
            maxHeight: '88vh',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Top Banner */}
          <div style={{ position: 'relative', height: 190, flexShrink: 0 }}>
            <img
              src={data.bannerImage || data.coverImage.extraLarge || data.coverImage.large}
              alt={title}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                opacity: 0.55,
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, rgba(6,7,10,0.2) 0%, rgba(12,15,22,0.96) 100%)',
              }}
            />
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close details"
              className="liquid-pill"
              style={{
                position: 'absolute',
                top: 14,
                right: 14,
                width: 36,
                height: 36,
                borderRadius: 10,
                color: '#fff',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={18} />
            </button>
          </div>

          {/* Scrollable Body */}
          <div style={{ overflowY: 'auto', padding: '0 24px 26px', marginTop: -62, position: 'relative' }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(150px, 190px) minmax(0, 1fr)',
                gap: 22,
                alignItems: 'start',
              }}
              className="details-grid"
            >
              {/* Left Sidebar (Re:ANIME Metadata Column) */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <img
                  src={data.coverImage.extraLarge || data.coverImage.large}
                  alt={title}
                  style={{
                    width: '100%',
                    borderRadius: 14,
                    border: '1px solid rgba(255,255,255,0.18)',
                    boxShadow: '0 16px 32px rgba(0,0,0,0.7)',
                  }}
                />

                <div
                  className="liquid-glass-subtle"
                  style={{
                    borderRadius: 14,
                    padding: 12,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                    fontSize: '0.78rem',
                  }}
                >
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>Type</span>
                    <div style={{ fontWeight: 600 }}>{data.format}</div>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>Episodes</span>
                    <div style={{ fontWeight: 600 }}>{data.episodes ?? 'Ongoing'}</div>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>Duration</span>
                    <div style={{ fontWeight: 600 }}>
                      {data.duration ? `${data.duration} min` : 'Unknown'}
                    </div>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>Status</span>
                    <div style={{ fontWeight: 600 }}>{data.status.replace(/_/g, ' ')}</div>
                  </div>
                  {data.season && (
                    <div>
                      <span style={{ color: 'var(--text-muted)' }}>Season</span>
                      <div style={{ fontWeight: 600 }}>
                        {data.season} {data.seasonYear}
                      </div>
                    </div>
                  )}
                  <a
                    href={`https://anilist.co/anime/${data.id}`}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      color: 'var(--accent)',
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      marginTop: 4,
                      fontWeight: 600,
                    }}
                  >
                    AniList <ExternalLink size={12} />
                  </a>
                </div>
              </div>

              {/* Main Right Column */}
              <div style={{ minWidth: 0, paddingTop: 12 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <span
                    className="liquid-pill"
                    style={{
                      padding: '3px 9px',
                      borderRadius: 999,
                      fontSize: '0.75rem',
                      fontFamily: 'var(--font-mono)',
                      color: 'var(--gold)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                    }}
                  >
                    <Star size={12} fill="currentColor" />
                    {formatScore(data.averageScore)}
                  </span>
                  {data.genres.map((g) => (
                    <span
                      key={g}
                      className="liquid-pill"
                      style={{
                        padding: '3px 9px',
                        borderRadius: 999,
                        fontSize: '0.72rem',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {g}
                    </span>
                  ))}
                </div>

                <h1
                  id="anime-details-title"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.35rem, 2.5vw, 1.95rem)',
                    margin: '0 0 4px',
                  }}
                >
                  {title}
                </h1>
                {secondaryTitle && secondaryTitle !== title && (
                  <p style={{ margin: '0 0 12px', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                    {secondaryTitle}
                  </p>
                )}

                <p style={{ margin: '0 0 16px', fontSize: '0.88rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
                  {data.description}
                </p>

                {/* Action Row: Watchlist Status, Trailer, Share */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
                  <select
                    aria-label="Watchlist status"
                    value={entry?.status ?? ''}
                    onChange={(e) => {
                      const val = e.target.value as WatchStatus;
                      if (val) {
                        onUpsertWatchlist(data, { status: val });
                      }
                    }}
                    className="btn-accent"
                    style={{
                      height: 38,
                      lineHeight: '38px',
                      padding: '0 14px',
                      borderRadius: 10,
                      fontSize: '0.82rem',
                      verticalAlign: 'middle',
                    }}
                  >
                    <option value="" style={{ background: '#0e1118', color: '#f8fafc' }}>
                      {t.addToWatchlist}
                    </option>
                    <option value="watching" style={{ background: '#0e1118', color: '#f8fafc' }}>
                      {t.statuses.watching}
                    </option>
                    <option value="plan_to_watch" style={{ background: '#0e1118', color: '#f8fafc' }}>
                      {t.statuses.plan_to_watch}
                    </option>
                    <option value="completed" style={{ background: '#0e1118', color: '#f8fafc' }}>
                      {t.statuses.completed}
                    </option>
                    <option value="on_hold" style={{ background: '#0e1118', color: '#f8fafc' }}>
                      {t.statuses.on_hold}
                    </option>
                    <option value="dropped" style={{ background: '#0e1118', color: '#f8fafc' }}>
                      {t.statuses.dropped}
                    </option>
                  </select>

                  {entry && (
                    <div
                      className="liquid-pill"
                      style={{
                        height: 38,
                        padding: '0 10px',
                        borderRadius: 10,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 8,
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.78rem',
                      }}
                    >
                      <span>
                        EP {entry.progress}/{data.episodes ?? '?'}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onUpsertWatchlist(data, { progress: entry.progress + 1 })
                        }
                        style={{
                          background: 'rgba(var(--accent-rgb), 0.2)',
                          border: '1px solid rgba(var(--accent-rgb), 0.5)',
                          color: 'var(--accent)',
                          borderRadius: 6,
                          padding: '2px 7px',
                          cursor: 'pointer',
                          fontWeight: 700,
                        }}
                      >
                        <Plus size={12} />1
                      </button>
                    </div>
                  )}

                  {data.trailer?.id && (
                    <button
                      type="button"
                      onClick={() => setShowTrailer((v) => !v)}
                      className="liquid-pill"
                      style={{
                        height: 38,
                        padding: '0 14px',
                        borderRadius: 10,
                        color: 'var(--text-primary)',
                        fontWeight: 600,
                        fontSize: '0.82rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        cursor: 'pointer',
                      }}
                    >
                      <Play size={14} />
                      {showTrailer ? 'Hide Trailer' : '1080p Trailer'}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(
                        `https://anilist.co/anime/${data.id}`,
                      );
                      setCopied(true);
                      setTimeout(() => setCopied(false), 1800);
                    }}
                    className="liquid-pill"
                    style={{
                      height: 38,
                      padding: '0 12px',
                      borderRadius: 10,
                      color: 'var(--text-secondary)',
                      fontSize: '0.82rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      cursor: 'pointer',
                    }}
                  >
                    {copied ? <Check size={14} color="var(--accent)" /> : <Share2 size={14} />}
                    {copied ? 'Copied' : 'Share'}
                  </button>
                </div>

                {/* Official 1080p Trailer Embed */}
                {anime && showTrailer && data.trailer?.id && (
                  <div style={{ marginBottom: 16 }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                      <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                        Trailer Language:
                      </span>
                      {(
                        [
                          { id: 'jp', label: 'Original (JP)' },
                          { id: 'en', label: 'English CC' },
                          { id: 'hi', label: 'हिन्दी (Hindi CC)' },
                          { id: 'es', label: 'Español CC' },
                        ] as const
                      ).map((tl) => (
                        <button
                          key={tl.id}
                          type="button"
                          onClick={() => setTrailerLang(tl.id)}
                          className="liquid-pill"
                          style={{
                            padding: '4px 10px',
                            borderRadius: 999,
                            fontSize: '0.72rem',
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
                        borderRadius: 14,
                        overflow: 'hidden',
                        aspectRatio: '16 / 9',
                        border: '1px solid var(--glass-border)',
                      }}
                    >
                      <iframe
                        key={`${data.trailer.id}-${trailerLang}`}
                        title={`${title} Trailer`}
                        src={`https://www.youtube.com/embed/${data.trailer.id}?rel=0&mute=0&enablejsapi=1&cc_load_policy=1&cc_lang_pref=${trailerLang === 'jp' ? 'en' : trailerLang}&hl=${trailerLang === 'jp' ? 'en' : trailerLang}`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        style={{ width: '100%', height: '100%', border: 'none' }}
                      />
                    </div>
                  </div>
                )}

                {/* Where to Watch (Official Platforms) */}
                {Boolean(data.externalLinks?.length) && (
                  <div style={{ marginBottom: 16 }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 6 }}>
                      Official Platforms & Links
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                      {data.externalLinks?.slice(0, 6).map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          className="liquid-pill"
                          style={{
                            padding: '5px 11px',
                            borderRadius: 9,
                            fontSize: '0.76rem',
                            color: 'var(--text-primary)',
                            textDecoration: 'none',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 5,
                          }}
                        >
                          {link.site}
                          <ExternalLink size={11} />
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tabs: Overview / Cast / Recommendations */}
                <div
                  role="tablist"
                  aria-label="Anime details tabs"
                  style={{
                    display: 'flex',
                    borderBottom: '1px solid rgba(255,255,255,0.1)',
                    marginBottom: 14,
                    overflowX: 'auto',
                  }}
                >
                  {(['overview', 'cast', 'recommendations'] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={activeTab === tab}
                      className="tab-btn"
                      onClick={() => setActiveTab(tab)}
                      style={{ textTransform: 'capitalize' }}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                {activeTab === 'overview' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    {Boolean(data.studios.length) && (
                      <div>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          Studios
                        </span>
                        <div style={{ fontWeight: 600, fontSize: '0.86rem', marginTop: 2 }}>
                          {data.studios.join(', ')}
                        </div>
                      </div>
                    )}

                    {Boolean(data.tags?.length) && (
                      <div>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            marginBottom: 6,
                          }}
                        >
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                            Tags
                          </span>
                          {spoilerCount > 0 && (
                            <button
                              type="button"
                              onClick={() => setShowSpoilers((s) => !s)}
                              style={{
                                background: 'none',
                                border: 'none',
                                color: 'var(--accent)',
                                fontSize: '0.74rem',
                                cursor: 'pointer',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 4,
                              }}
                            >
                              {showSpoilers ? <EyeOff size={12} /> : <Eye size={12} />}
                              {showSpoilers ? 'Hide' : `Show ${spoilerCount}`} spoiler tags
                            </button>
                          )}
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                          {visibleTags.map((tag) => (
                            <span
                              key={tag.name}
                              className="liquid-glass-subtle"
                              style={{
                                padding: '4px 9px',
                                borderRadius: 8,
                                fontSize: '0.74rem',
                                color: tag.isMediaSpoiler ? '#fca5a5' : 'var(--text-secondary)',
                              }}
                            >
                              {tag.name}{' '}
                              <span style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>
                                {tag.rank}%
                              </span>
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {Boolean(data.relations?.length) && (
                      <div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 8 }}>
                          Related Seasons & Series
                        </div>
                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(175px, 1fr))',
                            gap: 8,
                          }}
                        >
                          {data.relations?.slice(0, 6).map((rel) => (
                            <div
                              key={rel.id}
                              className="liquid-glass-subtle"
                              style={{
                                display: 'flex',
                                gap: 8,
                                padding: 7,
                                borderRadius: 10,
                                alignItems: 'center',
                              }}
                            >
                              <img
                                src={rel.coverImage}
                                alt={rel.title.romaji}
                                style={{ width: 36, height: 48, borderRadius: 6, objectFit: 'cover' }}
                              />
                              <div style={{ minWidth: 0 }}>
                                <div style={{ fontSize: '0.66rem', color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>
                                  {rel.relationType.replace(/_/g, ' ')}
                                </div>
                                <div
                                  style={{
                                    fontSize: '0.76rem',
                                    fontWeight: 600,
                                    whiteSpace: 'nowrap',
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                  }}
                                >
                                  {rel.title.english || rel.title.romaji}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'cast' && (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))',
                      gap: 10,
                    }}
                  >
                    {(data.characters ?? []).length ? (
                      data.characters?.map((char) => (
                        <div
                          key={char.id}
                          className="liquid-glass-subtle"
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 10,
                            padding: 8,
                            borderRadius: 11,
                          }}
                        >
                          <img
                            src={char.image}
                            alt={char.name}
                            style={{ width: 42, height: 52, borderRadius: 8, objectFit: 'cover' }}
                          />
                          <div style={{ minWidth: 0 }}>
                            <div style={{ fontSize: '0.8rem', fontWeight: 600 }}>{char.name}</div>
                            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                              {char.role}
                              {char.voiceActor ? ` · ${char.voiceActor.name}` : ''}
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.84rem' }}>
                        Character & voice actor info unavailable for this entry.
                      </p>
                    )}
                  </div>
                )}

                {activeTab === 'recommendations' && (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))',
                      gap: 10,
                    }}
                  >
                    {(data.recommendations ?? []).length ? (
                      data.recommendations?.map((rec) => (
                        <button
                          key={rec.id}
                          type="button"
                          onClick={() => onSelectAnime(rec)}
                          className="liquid-glass-subtle"
                          style={{
                            padding: 6,
                            borderRadius: 12,
                            cursor: 'pointer',
                            textAlign: 'left',
                            color: 'var(--text-primary)',
                          }}
                        >
                          <img
                            src={rec.coverImage.large}
                            alt={getAnimeTitle(rec, titleLang)}
                            style={{
                              width: '100%',
                              aspectRatio: '3 / 4',
                              borderRadius: 8,
                              objectFit: 'cover',
                              marginBottom: 6,
                            }}
                          />
                          <div
                            style={{
                              fontSize: '0.76rem',
                              fontWeight: 600,
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                            }}
                          >
                            {getAnimeTitle(rec, titleLang)}
                          </div>
                        </button>
                      ))
                    ) : (
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.84rem' }}>
                        No recommendations loaded yet.
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
