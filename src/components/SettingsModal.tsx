import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { AppSettings, UILanguage } from '../types/anime';
import { APP_ICONS } from './AppIcons';

interface SettingsModalProps {
  open: boolean;
  settings: AppSettings;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  onClose: () => void;
}

export function SettingsModal({
  open,
  settings,
  onUpdateSettings,
  onClose,
}: SettingsModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="settings-title"
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
      style={{ width: 'min(92vw, 680px)' }}
    >
      <div className="liquid-glass" style={{ borderRadius: 20, padding: 22 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 18,
          }}
        >
          <h1 id="settings-title" className="section-title">
            Preferences &amp; Custom App Icons
          </h1>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close settings"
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
            <X size={16} />
          </button>
        </div>

        {/* 12 Custom App Icons Picker */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: '0.84rem', fontWeight: 600, marginBottom: 8 }}>
            Choose Your App Icon (12 Designs)
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
              gap: 8,
            }}
          >
            {APP_ICONS.map((icon) => {
              const active = settings.appIcon === icon.id;
              return (
                <button
                  key={icon.id}
                  type="button"
                  onClick={() => onUpdateSettings({ appIcon: icon.id })}
                  className="liquid-glass-subtle"
                  style={{
                    padding: '10px 8px',
                    borderRadius: 12,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 6,
                    cursor: 'pointer',
                    color: 'var(--text-primary)',
                    borderColor: active ? 'var(--accent)' : undefined,
                    background: active ? 'rgba(var(--accent-rgb), 0.14)' : undefined,
                  }}
                >
                  {icon.render(30)}
                  <span style={{ fontSize: '0.72rem', fontWeight: active ? 700 : 500 }}>
                    {icon.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Language & Display */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 12,
          }}
        >
          <label className="liquid-glass-subtle" style={{ padding: 12, borderRadius: 12 }}>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginBottom: 6 }}>
              Interface Language
            </div>
            <select
              value={settings.uiLang}
              onChange={(e) =>
                onUpdateSettings({ uiLang: e.target.value as UILanguage })
              }
              style={{
                width: '100%',
                height: 36,
                borderRadius: 8,
                background: 'rgba(10,12,18,0.85)',
                color: 'var(--text-primary)',
                border: '1px solid rgba(255,255,255,0.14)',
                padding: '0 8px',
              }}
            >
              <option value="en">English</option>
              <option value="ja">日本語 (Japanese)</option>
              <option value="hi">हिन्दी (Hindi)</option>
              <option value="es">Español (Spanish)</option>
            </select>
          </label>

          <label className="liquid-glass-subtle" style={{ padding: 12, borderRadius: 12 }}>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginBottom: 6 }}>
              Anime Titles
            </div>
            <select
              value={settings.titleLang}
              onChange={(e) =>
                onUpdateSettings({ titleLang: e.target.value as 'en' | 'jp' })
              }
              style={{
                width: '100%',
                height: 36,
                borderRadius: 8,
                background: 'rgba(10,12,18,0.85)',
                color: 'var(--text-primary)',
                border: '1px solid rgba(255,255,255,0.14)',
                padding: '0 8px',
              }}
            >
              <option value="en">English</option>
              <option value="jp">Japanese (Romaji)</option>
            </select>
          </label>
        </div>
      </div>
    </dialog>
  );
}
