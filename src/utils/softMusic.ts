/**
 * Gentle F-major celesta/harp & warm ambient pad synthesizer using Web Audio API.
 * Starts cleanly on user gesture and supports smooth fade-in / fade-out toggling.
 */

interface NoteStep {
  melody: number;
  pad?: number[];
  dur: number;
}

class SoftMusicPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private delayNode: DelayNode | null = null;
  private timerId: number | null = null;
  private stepIndex = 0;
  private playing = false;

  // Dreamy Fmaj7 - Dm7 - Bbmaj7 - C9sus4 progression (frequencies in Hz)
  private readonly sequence: NoteStep[] = [
    { melody: 349.23, pad: [174.61, 220.0, 261.63, 329.63], dur: 0.72 }, // F4 + Fmaj7
    { melody: 440.0, dur: 0.72 }, // A4
    { melody: 523.25, dur: 0.72 }, // C5
    { melody: 659.25, dur: 1.05 }, // E5
    { melody: 587.33, dur: 0.72 }, // D5
    { melody: 523.25, dur: 1.1 }, // C5

    { melody: 293.66, pad: [146.83, 220.0, 261.63, 349.23], dur: 0.72 }, // D4 + Dm7
    { melody: 440.0, dur: 0.72 }, // A4
    { melody: 523.25, dur: 0.72 }, // C5
    { melody: 698.46, dur: 1.05 }, // F5
    { melody: 659.25, dur: 0.72 }, // E5
    { melody: 523.25, dur: 1.1 }, // C5

    { melody: 233.08, pad: [116.54, 174.61, 220.0, 293.66], dur: 0.72 }, // Bb3 + Bbmaj7
    { melody: 349.23, dur: 0.72 }, // F4
    { melody: 440.0, dur: 0.72 }, // A4
    { melody: 587.33, dur: 1.05 }, // D5
    { melody: 523.25, dur: 0.72 }, // C5
    { melody: 440.0, dur: 1.1 }, // A4

    { melody: 261.63, pad: [130.81, 174.61, 233.08, 293.66], dur: 0.72 }, // C4 + C9sus4
    { melody: 349.23, dur: 0.72 }, // F4
    { melody: 466.16, dur: 0.72 }, // Bb4
    { melody: 587.33, dur: 1.05 }, // D5
    { melody: 523.25, dur: 0.85 }, // C5
    { melody: 440.0, dur: 1.3 }, // A4
  ];

  private ensureContext() {
    if (this.ctx) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const master = ctx.createGain();
    master.gain.value = 0;

    // Gentle low-pass warmth
    const warmth = ctx.createBiquadFilter();
    warmth.type = 'lowpass';
    warmth.frequency.value = 1850;

    // Soft echo tail
    const delay = ctx.createDelay(1.0);
    delay.delayTime.value = 0.42;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.34;
    const wetGain = ctx.createGain();
    wetGain.gain.value = 0.38;

    delay.connect(feedback);
    feedback.connect(delay);
    delay.connect(wetGain);
    wetGain.connect(warmth);

    warmth.connect(master);
    master.connect(ctx.destination);

    this.ctx = ctx;
    this.masterGain = master;
    this.delayNode = delay;
  }

  private playChime(freq: number) {
    if (!this.ctx || !this.masterGain || !this.delayNode) return;
    const now = this.ctx.currentTime;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    osc1.type = 'sine';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2, now);

    const osc2Gain = this.ctx.createGain();
    osc2Gain.gain.value = 0.12;

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.11, now + 0.045);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 2.6);

    osc1.connect(env);
    osc2.connect(osc2Gain);
    osc2Gain.connect(env);

    env.connect(this.masterGain);
    env.connect(this.delayNode);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 2.7);
    osc2.stop(now + 2.7);
  }

  private playPad(freqs: number[]) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    freqs.forEach((f) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);

      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.032, now + 1.2);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 4.8);

      osc.connect(env);
      env.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + 4.9);
    });
  }

  private scheduleNext = () => {
    if (!this.playing) return;
    const step = this.sequence[this.stepIndex % this.sequence.length];
    this.playChime(step.melody);
    if (step.pad) {
      this.playPad(step.pad);
    }
    this.stepIndex += 1;
    this.timerId = window.setTimeout(this.scheduleNext, step.dur * 1000);
  };

  public start() {
    this.ensureContext();
    if (!this.ctx || !this.masterGain) return;
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    if (this.playing) return;
    this.playing = true;

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.linearRampToValueAtTime(0.32, now + 1.2);

    this.scheduleNext();
  }

  public stop() {
    this.playing = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.6);
    }
  }

  public toggle(): boolean {
    if (this.playing) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }

  public isPlaying(): boolean {
    return this.playing;
  }
}

export const softMusic = new SoftMusicPlayer();
