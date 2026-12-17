const SOUND_FILES = {
  flip: './sounds/flip.wav',
  match: './sounds/match.wav',
  mismatch: './sounds/mismatch.wav',
  reveal: './sounds/reveal.wav',
  click: './sounds/click.wav',
  quizCorrect: './sounds/quiz-correct.wav',
  quizWrong: './sounds/quiz-wrong.wav',
  victory: './sounds/victory.wav',
};

class SoundManager {
  constructor() {
    this.muted = false;
    this.ctx = null;
    this.buffers = new Map();
    this.loading = false;
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  async preload() {
    if (this.loading || this.buffers.size > 0) return;
    const ctx = this.ensureContext();
    if (!ctx || typeof fetch === 'undefined') return;

    this.loading = true;
    await Promise.all(
      Object.entries(SOUND_FILES).map(async ([key, src]) => {
        try {
          const res = await fetch(src);
          if (!res.ok) return;
          const arr = await res.arrayBuffer();
          const decoded = await ctx.decodeAudioData(arr);
          this.buffers.set(key, decoded);
        } catch {
          // Ignore decoding failures in headless/restricted environments
        }
      })
    );
    this.loading = false;
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
  }

  isMuted() {
    return this.muted;
  }

  play(key) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    if (this.buffers.size === 0 && !this.loading) {
      this.preload();
    }

    const buffer = this.buffers.get(key);
    if (!buffer) return;

    try {
      const source = ctx.createBufferSource();
      const gainNode = ctx.createGain();
      gainNode.gain.value = key === 'click' || key === 'flip' ? 0.45 : 0.65;
      source.buffer = buffer;
      source.connect(gainNode);
      gainNode.connect(ctx.destination);
      source.start(0);
    } catch {
      // Fail silently so gameplay continues uninterrupted
    }
  }
}

export const soundManager = new SoundManager();
