/**
 * Ambient BGM engine with sample-accurate looping, gentle lowpass softening,
 * reading-mode ducking, tab-visibility auto-pause, and synthesized synthwave pad fallback.
 *
 * Drop an audio file into `public/portal-assets/audio/` and set `"track"` in `manifest.json`
 * to switch automatically from the built-in synth pad to your custom loop.
 */

import { assetUrl } from '../utils/assetUrl.js';

const MANIFEST_URL = assetUrl('portal-assets/audio/manifest.json');

// Ascending synthwave progression (Cmaj9 -> D6/9 -> Eadd9 -> Gadd9 / Dadd9)
const SYNTH_CHORDS = [
  { dur: 2.667, notes: [36, 48, 55, 59, 64], arp: [64, 67, 71, 72] },
  { dur: 2.667, notes: [38, 50, 57, 62, 66], arp: [66, 69, 74, 76] },
  { dur: 2.667, notes: [40, 52, 59, 64, 68], arp: [68, 71, 76, 80] },
  { dur: 1.333, notes: [43, 55, 59, 62, 66], arp: [79, 74] },
  { dur: 1.333, notes: [38, 50, 57, 62, 66], arp: [78, 74] },
];

function midiToHz(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

class BgmEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.duckGain = null;
    this.filterNode = null;
    this.compressor = null;

    this.sourceNode = null;
    this.decodedBuffer = null;
    this.manifest = null;

    this.synthTimer = null;
    this.chordIndex = 0;

    this.enabled = false;
    this.loading = false;
    this.mode = 'idle'; // 'idle' | 'track' | 'synth'
    this.readingDuck = false;

    this.baseGain = 0.18;
    this.baseCutoff = 2800;

    this.listeners = new Set();
    this.onVisibilityBound = () => this.handleVisibility();
  }

  subscribe(fn) {
    this.listeners.add(fn);
    fn(this.getSnapshot());
    return () => this.listeners.delete(fn);
  }

  emit() {
    const snap = this.getSnapshot();
    this.listeners.forEach((fn) => fn(snap));
  }

  getSnapshot() {
    return {
      enabled: this.enabled,
      loading: this.loading,
      mode: this.mode,
      title: this.manifest?.title || 'Ambient Pad',
      artist: this.manifest?.artist || '',
    };
  }

  ensureGraph() {
    if (this.ctx) return this.ctx;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = this.baseCutoff;
    filter.Q.value = 0.65;

    const duckGain = ctx.createGain();
    duckGain.gain.value = this.readingDuck ? 0.72 : 1;

    const masterGain = ctx.createGain();
    masterGain.gain.value = 0.0001;

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -20;
    compressor.knee.value = 16;
    compressor.ratio.value = 2.5;

    filter.connect(duckGain);
    duckGain.connect(masterGain);
    masterGain.connect(compressor);
    compressor.connect(ctx.destination);

    this.ctx = ctx;
    this.filterNode = filter;
    this.duckGain = duckGain;
    this.masterGain = masterGain;
    this.compressor = compressor;

    document.addEventListener('visibilitychange', this.onVisibilityBound);
    return ctx;
  }

  async loadManifestAndTrack() {
    try {
      const res = await fetch(MANIFEST_URL, { cache: 'no-cache' });
      if (!res.ok) return null;
      const manifest = await res.json();
      this.manifest = manifest;

      if (typeof manifest.gain === 'number' && manifest.gain > 0 && manifest.gain <= 1) {
        this.baseGain = manifest.gain;
      }
      if (typeof manifest.lowpassHz === 'number' && manifest.lowpassHz >= 400) {
        this.baseCutoff = manifest.lowpassHz;
      }

      if (!manifest.track || typeof manifest.track !== 'string') {
        return null;
      }

      const trackPath = manifest.track.startsWith('.') || manifest.track.startsWith('/')
        ? manifest.track
        : assetUrl(`portal-assets/audio/${manifest.track}`);

      const audioRes = await fetch(trackPath);
      if (!audioRes.ok) return null;
      const buf = await audioRes.arrayBuffer();
      const ctx = this.ensureGraph();
      if (!ctx) return null;
      this.decodedBuffer = await ctx.decodeAudioData(buf);
      return this.decodedBuffer;
    } catch {
      return null;
    }
  }

  startCustomTrack() {
    if (!this.ctx || !this.decodedBuffer || !this.filterNode) return;
    this.stopSourceNodes();

    const src = this.ctx.createBufferSource();
    src.buffer = this.decodedBuffer;
    src.loop = true;

    const start = Number(this.manifest?.loopStart || 0);
    const end = Number(this.manifest?.loopEnd || 0);
    if (start > 0 && start < this.decodedBuffer.duration) {
      src.loopStart = start;
    }
    if (end > start && end <= this.decodedBuffer.duration) {
      src.loopEnd = end;
    } else {
      src.loopEnd = this.decodedBuffer.duration;
    }

    src.connect(this.filterNode);
    src.start(0, src.loopStart || 0);
    this.sourceNode = src;
    this.mode = 'track';
  }

  scheduleSynthChord() {
    if (!this.ctx || !this.filterNode || !this.enabled) return 0;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const step = SYNTH_CHORDS[this.chordIndex % SYNTH_CHORDS.length];
    this.chordIndex += 1;

    const swell = step.dur + 0.85;
    const chordGain = ctx.createGain();
    chordGain.gain.setValueAtTime(0.0001, now);
    chordGain.gain.linearRampToValueAtTime(0.20, now + 0.65);
    chordGain.gain.setValueAtTime(0.20, now + swell - 0.9);
    chordGain.gain.exponentialRampToValueAtTime(0.0001, now + swell);

    // Subtle analog filter inside the synth voice to keep highs warm and dark
    const voiceFilter = ctx.createBiquadFilter();
    voiceFilter.type = 'lowpass';
    voiceFilter.frequency.setValueAtTime(420, now);
    voiceFilter.frequency.linearRampToValueAtTime(840, now + swell * 0.48);
    voiceFilter.frequency.linearRampToValueAtTime(380, now + swell);

    chordGain.connect(voiceFilter);
    voiceFilter.connect(this.filterNode);

    step.notes.forEach((midi, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'triangle' : idx % 2 === 0 ? 'sine' : 'sawtooth';
      osc.frequency.value = midiToHz(midi);
      osc.detune.value = (idx % 2 === 0 ? -4 : 4);

      const voiceGain = ctx.createGain();
      voiceGain.gain.value = idx === 0 ? 0.34 : osc.type === 'sawtooth' ? 0.06 : 0.16;

      osc.connect(voiceGain);
      voiceGain.connect(chordGain);
      osc.start(now);
      osc.stop(now + swell + 0.05);
    });

    // Ascending bell motif over each chord
    const noteGap = step.dur / step.arp.length;
    step.arp.forEach((midi, idx) => {
      const t = now + idx * noteGap;
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.value = midiToHz(midi);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.11, t + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0001, t + noteGap * 1.35);

      osc.connect(g);
      g.connect(this.filterNode);
      osc.start(t);
      osc.stop(t + noteGap * 1.4);
    });

    return step.dur;
  }

  startSynthFallback() {
    this.stopSourceNodes();
    this.mode = 'synth';
    const loopStep = () => {
      if (!this.enabled || this.mode !== 'synth') return;
      const dur = this.scheduleSynthChord() || 2.667;
      this.synthTimer = window.setTimeout(loopStep, dur * 1000);
    };
    loopStep();
  }

  stopSourceNodes() {
    if (this.synthTimer !== null) {
      window.clearTimeout(this.synthTimer);
      this.synthTimer = null;
    }
    if (this.sourceNode) {
      try {
        this.sourceNode.stop();
        this.sourceNode.disconnect();
      } catch {
        // Ignore already-stopped source
      }
      this.sourceNode = null;
    }
  }

  applyMixParams(fadeSeconds = 0.6) {
    if (!this.ctx || !this.masterGain || !this.duckGain || !this.filterNode) return;
    const now = this.ctx.currentTime;

    const targetMaster = this.enabled && !document.hidden ? this.baseGain : 0.0001;
    const targetDuck = this.readingDuck ? 0.72 : 1.0;
    const targetCutoff = this.readingDuck
      ? Math.min(this.baseCutoff, 1950)
      : this.baseCutoff;

    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.linearRampToValueAtTime(targetMaster, now + fadeSeconds);

    this.duckGain.gain.cancelScheduledValues(now);
    this.duckGain.gain.setValueAtTime(this.duckGain.gain.value, now);
    this.duckGain.gain.linearRampToValueAtTime(targetDuck, now + 0.55);

    this.filterNode.frequency.cancelScheduledValues(now);
    this.filterNode.frequency.setValueAtTime(this.filterNode.frequency.value, now);
    this.filterNode.frequency.linearRampToValueAtTime(targetCutoff, now + 0.55);
  }

  setReadingMode(isReading) {
    if (this.readingDuck === isReading) return;
    this.readingDuck = isReading;
    if (this.enabled) {
      this.applyMixParams(0.5);
    }
  }

  async enable() {
    if (this.enabled || this.loading) return;
    const ctx = this.ensureGraph();
    if (!ctx) return;

    this.loading = true;
    this.emit();

    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    if (!this.decodedBuffer && !this.manifest) {
      await this.loadManifestAndTrack();
    }

    this.enabled = true;
    this.loading = false;

    if (this.decodedBuffer) {
      this.startCustomTrack();
    } else {
      this.startSynthFallback();
    }

    this.applyMixParams(1.4);
    this.emit();
  }

  disable() {
    if (!this.enabled) return;
    this.enabled = false;
    this.applyMixParams(0.42);
    this.emit();

    window.setTimeout(() => {
      if (!this.enabled) {
        this.stopSourceNodes();
        this.mode = 'idle';
        this.ctx?.suspend().catch(() => {});
        this.emit();
      }
    }, 460);
  }

  async toggle() {
    if (this.enabled) {
      this.disable();
    } else {
      await this.enable();
    }
  }

  handleVisibility() {
    if (!this.ctx || !this.enabled) return;
    if (document.hidden) {
      this.applyMixParams(0.35);
      window.setTimeout(() => {
        if (document.hidden) {
          this.ctx?.suspend().catch(() => {});
        }
      }, 380);
    } else {
      this.ctx.resume().then(() => {
        this.applyMixParams(0.9);
      }).catch(() => {});
    }
  }
}

export const bgmEngine = new BgmEngine();
