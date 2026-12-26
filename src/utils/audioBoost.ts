import type { AudioBoostPreset } from '../types/anime';

export interface SoundPresetConfig {
  label: string;
  description: string;
  bass: number;
  clarity: number;
  air: number;
  gain: number;
  compressor: boolean;
}

export const SOUND_PRESETS: Record<AudioBoostPreset, SoundPresetConfig> = {
  off: {
    label: 'Flat / Off',
    description: 'Unprocessed original audio signal.',
    bass: 0,
    clarity: 0,
    air: 0,
    gain: 1.0,
    compressor: false,
  },
  cinema: {
    label: 'Anime Cinema',
    description: 'Punchy sub-bass, crisp OST highs, and dynamic leveling.',
    bass: 5,
    clarity: 4,
    air: 5,
    gain: 1.25,
    compressor: true,
  },
  dialogue: {
    label: 'Crystal Dialogue',
    description: 'Lifts 2.5 kHz vocal presence for clear Japanese & English dubs.',
    bass: -1,
    clarity: 7,
    air: 3,
    gain: 1.2,
    compressor: true,
  },
  bass: {
    label: 'Bass Boost',
    description: 'Deep 80 Hz low-end impact for action & battle scenes.',
    bass: 9,
    clarity: 2,
    air: 2,
    gain: 1.25,
    compressor: true,
  },
  night: {
    label: 'Night Mode',
    description: 'Tames loud explosions while keeping whispers audible.',
    bass: -2,
    clarity: 5,
    air: 2,
    gain: 1.15,
    compressor: true,
  },
};

export class AudioBoostEngine {
  private ctx: AudioContext | null = null;
  private source: MediaElementAudioSourceNode | null = null;
  private bassFilter: BiquadFilterNode | null = null;
  private clarityFilter: BiquadFilterNode | null = null;
  private airFilter: BiquadFilterNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private gainNode: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private attachedEl: HTMLMediaElement | null = null;

  attach(mediaEl: HTMLMediaElement) {
    if (this.attachedEl === mediaEl && this.ctx) {
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return;
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }

    this.attachedEl = mediaEl;
    this.source = this.ctx.createMediaElementSource(mediaEl);

    this.bassFilter = this.ctx.createBiquadFilter();
    this.bassFilter.type = 'lowshelf';
    this.bassFilter.frequency.value = 80;

    this.clarityFilter = this.ctx.createBiquadFilter();
    this.clarityFilter.type = 'peaking';
    this.clarityFilter.frequency.value = 2500;
    this.clarityFilter.Q.value = 1.1;

    this.airFilter = this.ctx.createBiquadFilter();
    this.airFilter.type = 'highshelf';
    this.airFilter.frequency.value = 10000;

    this.compressor = this.ctx.createDynamicsCompressor();
    this.compressor.threshold.value = -24;
    this.compressor.knee.value = 18;
    this.compressor.ratio.value = 5;
    this.compressor.attack.value = 0.004;
    this.compressor.release.value = 0.2;

    this.gainNode = this.ctx.createGain();
    this.analyser = this.ctx.createAnalyser();
    this.analyser.fftSize = 64;

    this.source
      .connect(this.bassFilter)
      .connect(this.clarityFilter)
      .connect(this.airFilter)
      .connect(this.compressor)
      .connect(this.gainNode)
      .connect(this.analyser)
      .connect(this.ctx.destination);

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
  }

  applySettings(opts: {
    bass: number;
    clarity: number;
    air: number;
    gain: number;
    compressorEnabled: boolean;
  }) {
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    const now = this.ctx.currentTime;
    if (this.bassFilter) this.bassFilter.gain.setValueAtTime(opts.bass, now);
    if (this.clarityFilter) this.clarityFilter.gain.setValueAtTime(opts.clarity, now);
    if (this.airFilter) this.airFilter.gain.setValueAtTime(opts.air, now);
    if (this.gainNode) this.gainNode.gain.setValueAtTime(opts.gain, now);
    if (this.compressor) {
      this.compressor.ratio.setValueAtTime(
        opts.compressorEnabled ? 5 : 1,
        now,
      );
      this.compressor.threshold.setValueAtTime(
        opts.compressorEnabled ? -24 : 0,
        now,
      );
    }
  }

  getFrequencyData(target: Uint8Array<ArrayBuffer>): boolean {
    if (!this.analyser) return false;
    this.analyser.getByteFrequencyData(target);
    return true;
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
  }

  playTestChime() {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(659.25, this.ctx.currentTime + 0.18);
    g.gain.setValueAtTime(0.18, this.ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.35);
    osc.connect(g).connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.36);
  }
}
