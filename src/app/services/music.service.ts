import { Injectable, OnDestroy, signal } from '@angular/core';

const TRACK_SRC = 'audio/romantic.mp3';
const TRACK_VOLUME = 0.62;

/**
 * Lazily creates a single looping audio element for the portfolio soundtrack.
 * The file is only requested after the visitor presses play, which keeps the
 * initial page load light and respects browser autoplay policies.
 */
@Injectable({ providedIn: 'root' })
export class MusicService implements OnDestroy {
  private readonly playing = signal(false);
  readonly isPlaying = this.playing.asReadonly();

  private audio: HTMLAudioElement | null = null;

  toggle(): void {
    const audio = this.ensureAudio();
    if (!audio) {
      return;
    }

    if (this.playing()) {
      audio.pause();
    } else {
      const playback = audio.play();
      if (playback) {
        playback.catch(() => this.playing.set(false));
      }
    }
  }

  ngOnDestroy(): void {
    if (this.audio) {
      this.audio.pause();
      this.audio.remove();
      this.audio = null;
    }
    this.playing.set(false);
  }

  private ensureAudio(): HTMLAudioElement | null {
    if (this.audio) {
      return this.audio;
    }
    if (typeof document === 'undefined') {
      return null;
    }

    const audio = document.createElement('audio');
    audio.src = TRACK_SRC;
    audio.loop = true;
    audio.preload = 'none';
    audio.volume = TRACK_VOLUME;
    audio.hidden = true;
    audio.setAttribute('aria-hidden', 'true');
    audio.setAttribute('playsinline', '');
    audio.dataset['portfolioMusic'] = 'romantic';
    audio.addEventListener('play', () => this.playing.set(true));
    audio.addEventListener('pause', () => this.playing.set(false));
    audio.addEventListener('ended', () => this.playing.set(false));
    audio.addEventListener('error', () => this.playing.set(false));
    document.body.appendChild(audio);

    this.audio = audio;
    return audio;
  }
}
