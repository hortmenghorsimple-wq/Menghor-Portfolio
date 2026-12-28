import { Injectable, OnDestroy, signal } from '@angular/core';

const TRACK_SRC = 'audio/ss jas ery.mp3';
const TRACK_VOLUME = 0.80;

/**
 * Owns the single looping audio element for the portfolio soundtrack.
 * Playback starts automatically when the site opens. Browsers that block
 * sound before a user gesture reject play(); in that case playback begins on
 * the visitor's first interaction with the page.
 */
@Injectable({ providedIn: 'root' })
export class MusicService implements OnDestroy {
  private readonly playing = signal(false);
  readonly isPlaying = this.playing.asReadonly();

  private audio: HTMLAudioElement | null = null;
  private gestureCleanup: (() => void) | null = null;
  private retrying = false;

  /** Attempts to start the soundtrack as soon as the site opens. */
  autoplay(): void {
    if (this.playing()) {
      return;
    }
    const audio = this.ensureAudio();
    if (!audio) {
      return;
    }

    try {
      const playback = audio.play();
      if (playback) {
        playback.catch(() => this.waitForFirstGesture());
      }
    } catch {
      this.waitForFirstGesture();
    }
  }

  toggle(): void {
    const audio = this.ensureAudio();
    if (!audio) {
      return;
    }
    this.cancelGestureWait();

    if (this.playing()) {
      audio.pause();
    } else {
      this.play(audio);
    }
  }

  ngOnDestroy(): void {
    this.cancelGestureWait();
    if (this.audio) {
      if (!this.audio.paused) {
        this.audio.pause();
      }
      this.audio.remove();
      this.audio = null;
    }
    this.playing.set(false);
  }

  private play(audio: HTMLAudioElement): void {
    const playback = audio.play();
    if (playback) {
      playback.catch(() => this.playing.set(false));
    }
  }

  private waitForFirstGesture(): void {
    if (this.gestureCleanup || typeof document === 'undefined') {
      return;
    }

    const onGesture = (event: Event) => {
      const target = event.target as Element | null;
      if (target && typeof target.closest === 'function' && target.closest('.music-toggle')) {
        // The button's own click handler starts playback; this avoids a double toggle.
        return;
      }
      this.retryFromGesture();
    };

    const options: AddEventListenerOptions = { capture: true, passive: true };
    document.addEventListener('pointerdown', onGesture, options);
    document.addEventListener('keydown', onGesture, options);
    document.addEventListener('touchstart', onGesture, options);
    document.addEventListener('click', onGesture, options);

    this.gestureCleanup = () => {
      document.removeEventListener('pointerdown', onGesture, options);
      document.removeEventListener('keydown', onGesture, options);
      document.removeEventListener('touchstart', onGesture, options);
      document.removeEventListener('click', onGesture, options);
    };
  }

  private retryFromGesture(): void {
    const audio = this.audio;
    if (!audio || this.playing() || this.retrying) {
      return;
    }
    this.retrying = true;
    let playback: Promise<void> | undefined;
    try {
      playback = audio.play();
    } catch {
      this.retrying = false;
      return;
    }
    if (!playback) {
      this.retrying = false;
      return;
    }
    playback.then(
      () => {
        this.retrying = false;
        this.cancelGestureWait();
      },
      () => {
        this.retrying = false;
      },
    );
  }

  private cancelGestureWait(): void {
    this.gestureCleanup?.();
    this.gestureCleanup = null;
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
    audio.preload = 'auto';
    audio.volume = TRACK_VOLUME;
    audio.hidden = true;
    audio.setAttribute('aria-hidden', 'true');
    audio.setAttribute('playsinline', '');
    audio.dataset['portfolioMusic'] = 'romantic';
    audio.addEventListener('play', () => {
      this.playing.set(true);
      this.cancelGestureWait();
    });
    audio.addEventListener('pause', () => this.playing.set(false));
    audio.addEventListener('ended', () => this.playing.set(false));
    audio.addEventListener('error', () => this.playing.set(false));
    document.body.appendChild(audio);

    this.audio = audio;
    return audio;
  }
}
