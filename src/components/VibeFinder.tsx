import { Dices, Flame, Heart, Brain, Moon, Cpu, Sparkles, Wand2 } from 'lucide-react';
import type { UILanguage, VibeId } from '../types/anime';
import { UI_TRANSLATIONS } from '../utils/i18n';

interface VibeFinderProps {
  selectedVibe: VibeId;
  uiLang: UILanguage;
  onSelectVibe: (vibe: VibeId) => void;
  onSurpriseMe: () => void;
  onHelpChoose?: () => void;
}

export const VIBE_OPTIONS: Array<{
  id: VibeId;
  label: string;
  genre?: string;
  icon: typeof Sparkles;
}> = [
  { id: 'all', label: 'All Vibes', icon: Sparkles },
  { id: 'hype', label: 'Hype Battles', genre: 'Action', icon: Flame },
  { id: 'cozy', label: 'Cozy & Healing', genre: 'Slice of Life', icon: Heart },
  { id: 'mindbending', label: 'Mind-Bending', genre: 'Psychological', icon: Brain },
  { id: 'dark', label: 'Dark & Gritty', genre: 'Drama', icon: Moon },
  { id: 'cyber', label: 'Cyberpunk / Sci-Fi', genre: 'Sci-Fi', icon: Cpu },
];

export function VibeFinder({
  selectedVibe,
  uiLang,
  onSelectVibe,
  onSurpriseMe,
  onHelpChoose,
}: VibeFinderProps) {
  const t = UI_TRANSLATIONS[uiLang];

  return (
    <section style={{ marginTop: 22 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 10,
          marginBottom: 12,
        }}
      >
        <h2 className="section-title">{t.watchByVibe}</h2>
        <div style={{ display: 'flex', gap: 8 }}>
          {onHelpChoose && (
            <button
              type="button"
              onClick={onHelpChoose}
              className="btn-accent"
              style={{
                padding: '7px 14px',
                borderRadius: 999,
                fontWeight: 700,
                fontSize: '0.8rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <Wand2 size={14} />
              {t.helpMeChoose}
            </button>
          )}
          <button
            type="button"
            onClick={onSurpriseMe}
            className="liquid-pill"
            style={{
              padding: '7px 14px',
              borderRadius: 999,
              color: 'var(--accent)',
              fontWeight: 600,
              fontSize: '0.8rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              cursor: 'pointer',
            }}
          >
            <Dices size={15} />
            {t.surpriseMe}
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {VIBE_OPTIONS.map((vibe) => {
          const Icon = vibe.icon;
          const active = selectedVibe === vibe.id;
          return (
            <button
              key={vibe.id}
              type="button"
              onClick={() => onSelectVibe(vibe.id)}
              className="liquid-pill"
              style={{
                padding: '8px 14px',
                borderRadius: 999,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                fontSize: '0.82rem',
                fontWeight: active ? 700 : 500,
                cursor: 'pointer',
                color: active ? 'var(--accent-fg)' : 'var(--text-primary)',
                background: active ? 'var(--accent)' : undefined,
                borderColor: active ? 'var(--accent)' : undefined,
              }}
            >
              <Icon size={14} />
              {vibe.label}
            </button>
          );
        })}
      </div>
    </section>
  );
}
