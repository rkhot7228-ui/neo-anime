import { useEffect, useRef, useState } from 'react';
import { Film, Headphones, Upload, Volume2, Zap } from 'lucide-react';
import type { AppSettings, AudioBoostPreset } from '../types/anime';
import { AudioBoostEngine, SOUND_PRESETS } from '../utils/audioBoost';

interface LocalPlayerPageProps {
  settings: AppSettings;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
}

export function LocalPlayerPage({
  settings,
  onUpdateSettings,
}: LocalPlayerPageProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<AudioBoostEngine | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>('');

  useEffect(() => {
    if (!engineRef.current) {
      engineRef.current = new AudioBoostEngine();
    }
    engineRef.current.applySettings({
      bass: settings.eqBass,
      clarity: settings.eqClarity,
      air: settings.eqAir,
      gain: settings.soundGain,
      compressorEnabled: settings.compressorEnabled,
    });
  }, [
    settings.eqBass,
    settings.eqClarity,
    settings.eqAir,
    settings.soundGain,
    settings.compressorEnabled,
  ]);

  useEffect(() => {
    let raf = 0;
    const data = new Uint8Array(32);

    const draw = () => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (canvas && ctx && engineRef.current) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const ok = engineRef.current.getFrequencyData(data);
        const bars = 24;
        const barW = canvas.width / bars;
        for (let i = 0; i < bars; i++) {
          const val = ok ? data[i] / 255 : 0.08;
          const h = Math.max(4, val * canvas.height);
          ctx.fillStyle = getComputedStyle(document.documentElement)
            .getPropertyValue('--accent')
            .trim() || '#a3e635';
          ctx.fillRect(i * barW + 2, canvas.height - h, barW - 4, h);
        }
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  const handleFile = (file: File) => {
    if (videoUrl) URL.revokeObjectURL(videoUrl);
    const url = URL.createObjectURL(file);
    setVideoUrl(url);
    setFileName(file.name);
  };

  const applyPreset = (preset: AudioBoostPreset) => {
    const cfg = SOUND_PRESETS[preset];
    onUpdateSettings({
      soundPreset: preset,
      eqBass: cfg.bass,
      eqClarity: cfg.clarity,
      eqAir: cfg.air,
      soundGain: cfg.gain,
      compressorEnabled: cfg.compressor,
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <section className="liquid-glass" style={{ borderRadius: 20, padding: 20 }}>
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
          <div>
            <h1 className="section-title">1080p Local Player + Sound Quality Boost</h1>
            <p style={{ margin: '6px 0 0', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              Play your own 1080p anime video files locally with real-time Web Audio API EQ, dynamic compression, and up to 150% volume boost.
            </p>
          </div>

          <label className="btn-accent" style={{ padding: '9px 16px', borderRadius: 11, display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: '0.84rem', cursor: 'pointer' }}>
            <Upload size={15} />
            Open Video File
            <input
              type="file"
              accept="video/*,.mkv,.mp4,.webm"
              hidden
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleFile(file);
              }}
            />
          </label>
        </div>

        {/* Video Stage */}
        <div
          className="liquid-glass-subtle"
          style={{
            borderRadius: 16,
            overflow: 'hidden',
            aspectRatio: '16 / 9',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(4, 6, 10, 0.85)',
          }}
        >
          {videoUrl ? (
            <video
              ref={videoRef}
              src={videoUrl}
              controls
              onPlay={() => {
                if (videoRef.current && engineRef.current) {
                  engineRef.current.attach(videoRef.current);
                  engineRef.current.resume();
                  engineRef.current.applySettings({
                    bass: settings.eqBass,
                    clarity: settings.eqClarity,
                    air: settings.eqAir,
                    gain: settings.soundGain,
                    compressorEnabled: settings.compressorEnabled,
                  });
                }
              }}
              style={{ width: '100%', height: '100%', background: '#000' }}
            />
          ) : (
            <div style={{ textAlign: 'center', padding: 28, color: 'var(--text-muted)' }}>
              <Film size={44} style={{ marginBottom: 10, opacity: 0.6 }} />
              <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4 }}>
                No local video loaded
              </div>
              <div style={{ fontSize: '0.82rem' }}>
                Select an MP4, WebM, or MKV file from your device to activate 1080p playback &amp; Sound Boost DSP.
              </div>
            </div>
          )}
        </div>

        {fileName && (
          <div style={{ marginTop: 10, fontSize: '0.78rem', fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>
            Loaded: {fileName}
          </div>
        )}
      </section>

      {/* Sound Quality Boost DSP Panel */}
      <section className="liquid-glass" style={{ borderRadius: 20, padding: 20 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
            marginBottom: 14,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Headphones size={18} color="var(--accent)" />
            <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.08rem' }}>
              Sound Quality Boost Engine
            </h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              type="button"
              onClick={() => engineRef.current?.playTestChime()}
              className="liquid-pill"
              style={{
                padding: '6px 12px',
                borderRadius: 9,
                fontSize: '0.76rem',
                color: 'var(--accent)',
                cursor: 'pointer',
              }}
            >
              Test Audio
            </button>
            <canvas
              ref={canvasRef}
              width={180}
              height={34}
              style={{ borderRadius: 8, background: 'rgba(255,255,255,0.04)' }}
            />
          </div>
        </div>

        {/* Presets */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
          {(Object.keys(SOUND_PRESETS) as AudioBoostPreset[]).map((key) => {
            const active = settings.soundPreset === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => applyPreset(key)}
                className="liquid-pill"
                style={{
                  padding: '7px 14px',
                  borderRadius: 999,
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  background: active ? 'var(--accent)' : undefined,
                  color: active ? 'var(--accent-fg)' : 'var(--text-primary)',
                }}
              >
                {SOUND_PRESETS[key].label}
              </button>
            );
          })}
        </div>

        <p style={{ margin: '0 0 16px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          {SOUND_PRESETS[settings.soundPreset].description}
        </p>

        {/* Sliders */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 14,
          }}
        >
          <label className="liquid-glass-subtle" style={{ padding: 12, borderRadius: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: 6 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Volume2 size={14} color="var(--accent)" /> Volume Boost
              </span>
              <strong style={{ fontFamily: 'var(--font-mono)' }}>{Math.round(settings.soundGain * 100)}%</strong>
            </div>
            <input
              type="range"
              min={0.5}
              max={1.5}
              step={0.05}
              value={settings.soundGain}
              onChange={(e) => onUpdateSettings({ soundGain: Number(e.target.value) })}
              style={{ width: '100%' }}
            />
          </label>

          <label className="liquid-glass-subtle" style={{ padding: 12, borderRadius: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: 6 }}>
              <span>Sub-Bass (80 Hz)</span>
              <strong style={{ fontFamily: 'var(--font-mono)' }}>{settings.eqBass > 0 ? `+${settings.eqBass}` : settings.eqBass} dB</strong>
            </div>
            <input
              type="range"
              min={-6}
              max={12}
              step={1}
              value={settings.eqBass}
              onChange={(e) => onUpdateSettings({ eqBass: Number(e.target.value) })}
              style={{ width: '100%' }}
            />
          </label>

          <label className="liquid-glass-subtle" style={{ padding: 12, borderRadius: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: 6 }}>
              <span>Vocal Clarity (2.5 kHz)</span>
              <strong style={{ fontFamily: 'var(--font-mono)' }}>{settings.eqClarity > 0 ? `+${settings.eqClarity}` : settings.eqClarity} dB</strong>
            </div>
            <input
              type="range"
              min={-6}
              max={12}
              step={1}
              value={settings.eqClarity}
              onChange={(e) => onUpdateSettings({ eqClarity: Number(e.target.value) })}
              style={{ width: '100%' }}
            />
          </label>

          <label className="liquid-glass-subtle" style={{ padding: 12, borderRadius: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: 6 }}>
              <span>Air &amp; Sparkle (10 kHz)</span>
              <strong style={{ fontFamily: 'var(--font-mono)' }}>{settings.eqAir > 0 ? `+${settings.eqAir}` : settings.eqAir} dB</strong>
            </div>
            <input
              type="range"
              min={-6}
              max={12}
              step={1}
              value={settings.eqAir}
              onChange={(e) => onUpdateSettings({ eqAir: Number(e.target.value) })}
              style={{ width: '100%' }}
            />
          </label>
        </div>

        <label
          style={{
            marginTop: 14,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            fontSize: '0.84rem',
            cursor: 'pointer',
          }}
        >
          <input
            type="checkbox"
            checked={settings.compressorEnabled}
            onChange={(e) =>
              onUpdateSettings({ compressorEnabled: e.target.checked })
            }
          />
          <Zap size={14} color="var(--accent)" />
          Dynamic Range Compressor (keeps quiet dialogue clear during loud action scenes)
        </label>
      </section>
    </div>
  );
}
