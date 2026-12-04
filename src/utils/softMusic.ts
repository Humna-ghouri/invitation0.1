/**
 * Lightweight background music player using the warm Islamic celebratory MP3.
 * Preloads on mount so mobile tap playback starts instantaneously without frame stutter.
 */

const AUDIO_SRC = '/assets/aistudio/u_7tah4qphbx-mooks-ramadhan-483598_6f3ba4a2.mp3';
const TARGET_VOLUME = 0.38;

class SoftMusicPlayer {
  private audio: HTMLAudioElement | null = null;
  private fadeTimer: number | null = null;
  private playing = false;

  private ensureAudio(): HTMLAudioElement {
    if (this.audio) return this.audio;
    const audio = new Audio(AUDIO_SRC);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0.01;
    this.audio = audio;
    return audio;
  }

  public preload() {
    const audio = this.ensureAudio();
    audio.load();
  }

  private clearFade() {
    if (this.fadeTimer !== null) {
      window.clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
  }

  private fadeVolume(to: number, durationMs: number, onDone?: () => void) {
    if (!this.audio) return;
    this.clearFade();

    const startVol = this.audio.volume;
    const steps = Math.max(1, Math.round(durationMs / 50));
    let current = 0;

    this.fadeTimer = window.setInterval(() => {
      if (!this.audio) {
        this.clearFade();
        return;
      }
      current += 1;
      const t = Math.min(1, current / steps);
      this.audio.volume = Math.max(0, Math.min(1, startVol + (to - startVol) * t));
      if (t >= 1) {
        this.clearFade();
        onDone?.();
      }
    }, 50);
  }

  public start() {
    const audio = this.ensureAudio();
    if (this.playing) return;
    this.playing = true;
    audio.volume = 0.02;

    void audio
      .play()
      .then(() => {
        if (this.playing) {
          this.fadeVolume(TARGET_VOLUME, 1200);
        }
      })
      .catch(() => {
        this.playing = false;
      });
  }

  public stop() {
    this.playing = false;
    const audio = this.audio;
    if (!audio) return;

    this.fadeVolume(0, 380, () => {
      if (!this.playing) audio.pause();
    });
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
