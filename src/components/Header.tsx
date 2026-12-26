import { useState } from 'react';
import {
  BookmarkCheck,
  Download,
  Languages,
  Menu,
  Search,
  Snowflake,
} from 'lucide-react';
import type { AppSettings, UILanguage } from '../types/anime';
import { UI_TRANSLATIONS } from '../utils/i18n';
import { getAppIcon } from './AppIcons';

interface HeaderProps {
  settings: AppSettings;
  watchlistCount: number;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  onOpenSearch: () => void;
  onNavigateWatchlist: () => void;
  onNavigateHome: () => void;
  onToggleMobileMenu: () => void;
  onInstallClick: () => void;
}

export function Header({
  settings,
  watchlistCount,
  onUpdateSettings,
  onOpenSearch,
  onNavigateWatchlist,
  onNavigateHome,
  onToggleMobileMenu,
  onInstallClick,
}: HeaderProps) {
  const [snowOpen, setSnowOpen] = useState(false);
  const t = UI_TRANSLATIONS[settings.uiLang];

  return (
    <header
      className="liquid-glass"
      style={{
        position: 'fixed',
        top: 10,
        left: 12,
        right: 12,
        height: 58,
        borderRadius: 16,
        zIndex: 40,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 14px',
        gap: 12,
      }}
    >
      {/* Left: Mobile Menu + Brand */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <button
          type="button"
          onClick={onToggleMobileMenu}
          aria-label="Toggle menu"
          className="liquid-pill lg-hidden"
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-primary)',
            cursor: 'pointer',
          }}
        >
          <Menu size={18} />
        </button>

        <button
          type="button"
          onClick={onNavigateHome}
          style={{
            background: 'none',
            border: 'none',
            padding: 0,
            display: 'flex',
            alignItems: 'center',
            gap: 9,
            cursor: 'pointer',
            color: 'var(--text-primary)',
          }}
        >
          <span
            style={{
              width: 32,
              height: 32,
              borderRadius: 9,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}
          >
            {getAppIcon(settings.appIcon).render(30)}
          </span>
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '1.08rem',
              letterSpacing: '0.03em',
            }}
          >
            NEO<span style={{ color: 'var(--accent)' }}>.ANIME</span>
          </span>
        </button>
      </div>

      {/* Center: Quick Search Trigger (⌘S / Ctrl+S) */}
      <button
        type="button"
        onClick={onOpenSearch}
        className="liquid-pill"
        style={{
          flex: '1 1 320px',
          maxWidth: 460,
          height: 38,
          borderRadius: 12,
          padding: '0 12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          color: 'var(--text-secondary)',
          cursor: 'pointer',
          fontSize: '0.86rem',
        }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: 8, overflow: 'hidden' }}>
          <Search size={15} />
          <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {t.searchPlaceholder}
          </span>
        </span>
        <kbd
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            padding: '2px 7px',
            borderRadius: 6,
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.14)',
            color: 'var(--text-primary)',
          }}
        >
          ⌘S
        </kbd>
      </button>

      {/* Right: EN/JP, UI Language, Snow Mode, Watchlist */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, position: 'relative' }}>
        {/* EN / JP Anime Title Switcher */}
        <button
          type="button"
          onClick={() =>
            onUpdateSettings({
              titleLang: settings.titleLang === 'en' ? 'jp' : 'en',
            })
          }
          className="liquid-pill"
          title="Switch Anime Title Language (English / Romaji)"
          style={{
            height: 36,
            padding: '0 10px',
            borderRadius: 10,
            color: 'var(--text-primary)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.78rem',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 5,
          }}
        >
          <span style={{ color: settings.titleLang === 'en' ? 'var(--accent)' : 'var(--text-muted)' }}>
            EN
          </span>
          <span style={{ color: 'var(--text-muted)' }}>/</span>
          <span style={{ color: settings.titleLang === 'jp' ? 'var(--accent)' : 'var(--text-muted)' }}>
            JP
          </span>
        </button>

        {/* UI Language Selector */}
        <label
          className="liquid-pill"
          style={{
            height: 36,
            padding: '0 8px',
            borderRadius: 10,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
            cursor: 'pointer',
          }}
          aria-label="Interface language"
          title="Change app language"
        >
          <Languages size={14} color="var(--text-secondary)" />
          <select
            value={settings.uiLang}
            onChange={(e) =>
              onUpdateSettings({ uiLang: e.target.value as UILanguage })
            }
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-primary)',
              fontSize: '0.78rem',
              outline: 'none',
              cursor: 'pointer',
            }}
          >
            <option value="en" style={{ background: '#0e1118' }}>EN</option>
            <option value="ja" style={{ background: '#0e1118' }}>日本語</option>
            <option value="hi" style={{ background: '#0e1118' }}>हिन्दी</option>
            <option value="es" style={{ background: '#0e1118' }}>ES</option>
          </select>
        </label>

        {/* Snow Mode Toggle + Popover */}
        <div style={{ position: 'relative' }}>
          <button
            type="button"
            onClick={() => {
              if (!settings.snowEnabled) {
                onUpdateSettings({ snowEnabled: true });
                setSnowOpen(true);
              } else {
                setSnowOpen((v) => !v);
              }
            }}
            className="liquid-pill"
            aria-label={t.snowMode}
            title={t.snowMode}
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: settings.snowEnabled ? '#38bdf8' : 'var(--text-secondary)',
              borderColor: settings.snowEnabled
                ? 'rgba(56, 189, 248, 0.55)'
                : undefined,
            }}
          >
            <Snowflake size={17} />
          </button>

          {snowOpen && (
            <div
              className="liquid-glass"
              style={{
                position: 'absolute',
                top: 46,
                right: 0,
                width: 250,
                padding: 14,
                borderRadius: 14,
                zIndex: 60,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 8,
                }}
              >
                <span style={{ fontWeight: 700, fontSize: '0.88rem', color: '#e0f2fe' }}>
                  ❄ {t.snowMode}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onUpdateSettings({ snowEnabled: !settings.snowEnabled });
                  }}
                  style={{
                    background: settings.snowEnabled
                      ? 'rgba(56,189,248,0.2)'
                      : 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(56,189,248,0.4)',
                    color: '#e0f2fe',
                    borderRadius: 8,
                    padding: '3px 9px',
                    fontSize: '0.75rem',
                    cursor: 'pointer',
                  }}
                >
                  {settings.snowEnabled ? 'On' : 'Off'}
                </button>
              </div>
              <label style={{ display: 'block', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                Snowfall intensity: <strong style={{ color: 'var(--text-primary)' }}>{settings.snowIntensity}%</strong>
                <input
                  type="range"
                  min={10}
                  max={100}
                  value={settings.snowIntensity}
                  onChange={(e) =>
                    onUpdateSettings({
                      snowEnabled: true,
                      snowIntensity: Number(e.target.value),
                    })
                  }
                  style={{ width: '100%', marginTop: 6 }}
                />
              </label>
              <p style={{ margin: '6px 0 0', fontSize: '0.7rem', color: 'var(--text-muted)', lineHeight: 1.35 }}>
                Below 100%, snow falls in gentle showers to stay light on mobile batteries.
              </p>
            </div>
          )}
        </div>

        {/* Install / Download App */}
        <button
          type="button"
          onClick={onInstallClick}
          className="liquid-pill"
          title="Install or Download App"
          aria-label="Install or Download App"
          style={{
            height: 36,
            padding: '0 10px',
            borderRadius: 10,
            color: 'var(--accent)',
            fontSize: '0.78rem',
            fontWeight: 600,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
            cursor: 'pointer',
          }}
        >
          <Download size={15} />
          <span className="hide-sm">Install</span>
        </button>

        {/* My Watchlist CTA */}
        <button
          type="button"
          onClick={onNavigateWatchlist}
          className="btn-accent"
          style={{
            height: 36,
            padding: '0 13px',
            borderRadius: 10,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            fontSize: '0.82rem',
          }}
        >
          <BookmarkCheck size={16} />
          <span className="hide-sm">{t.myWatchlist}</span>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              background: 'rgba(0,0,0,0.22)',
              padding: '1px 6px',
              borderRadius: 999,
            }}
          >
            {watchlistCount}
          </span>
        </button>
      </div>
    </header>
  );
}
