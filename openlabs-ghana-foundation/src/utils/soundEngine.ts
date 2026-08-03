// Web Audio API Synthesizer for Video Audio & Transition FX
class SoundEngine {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private timerId: any = null;
  private currentStep: number = 0;
  private isMuted: boolean = false;
  private volume: number = 0.25;
  private activeTheme: string = 'default';

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  // Play a synthesized musical tone
  public playNote(freq: number, duration: number = 0.25, type: OscillatorType = 'sine', gainVal: number = 0.15) {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      const now = ctx.currentTime;
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(gainVal * this.volume, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + duration + 0.05);
    } catch (e) {
      console.warn('Audio play error:', e);
    }
  }

  // Play frame transition chime sound
  public playTransitionChime() {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        this.playNote(freq, 0.2, 'triangle', 0.12);
      }, idx * 50);
    });
  }

  // Play a celebratory video end jingle
  public playCompletionJingle() {
    if (this.isMuted) return;
    const chords = [523.25, 659.25, 783.99, 1046.5, 1318.51]; // C Major arpeggio
    chords.forEach((freq, idx) => {
      setTimeout(() => {
        this.playNote(freq, 0.6, 'sine', 0.22);
      }, idx * 90);
    });
  }

  // Rhythmic background loop customized per video theme
  public startAmbientLoop(themeKey: string = 'default') {
    if (this.isPlaying && this.activeTheme === themeKey) return;
    this.stopAmbientLoop();

    this.isPlaying = true;
    this.activeTheme = themeKey;
    this.currentStep = 0;

    // Slow, atmospheric pace with cool IT synth sound signatures
    let intervalMs = 300; // Slower, relaxed IT tempo
    let scale: number[];
    let sequence: number[];
    let oscType: OscillatorType = 'sine';

    if (themeKey === 'gal-4' || themeKey.includes('hackathon')) {
      // Futuristic Cyber Hackathon Electro Synth (D Minor / F Major Cyber Pulse)
      intervalMs = 280;
      scale = [293.66, 349.23, 440.00, 523.25, 587.33, 698.46, 880.00, 1046.50]; // D4, F4, A4, C5, D5, F5, A5, C6
      sequence = [0, 2, 4, 3, 5, 2, 4, 6, 1, 3, 5, 7, 4, 2, 5, 0];
      oscType = 'triangle';
    } else if (themeKey === 'gal-6' || themeKey.includes('ai') || themeKey.includes('workshop')) {
      // Neural AI Lab Digital Bell Harmonic (Ethereal Ambient Synth)
      intervalMs = 320;
      scale = [261.63, 329.63, 392.00, 493.88, 523.25, 659.25, 783.99, 987.77]; // C Major 7th & 9th Neural Scale
      sequence = [0, 3, 2, 4, 1, 5, 3, 6, 2, 4, 7, 5, 3, 1, 4, 0];
      oscType = 'sine';
    } else if (themeKey === 'gal-7' || themeKey.includes('outreach') || themeKey.includes('mobile')) {
      // Solar High-Tech African Innovation Pulse (Warm Marimba & Cyber Chime)
      intervalMs = 300;
      scale = [220.00, 277.18, 329.63, 440.00, 554.37, 659.25, 880.00, 1108.73]; // A Major Afro-Tech Scale
      sequence = [0, 2, 4, 3, 5, 2, 1, 4, 3, 6, 5, 7, 4, 2, 3, 0];
      oscType = 'sine';
    } else {
      // Default Cyber IT Synth Profile
      scale = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25];
      sequence = [0, 2, 4, 3, 5, 4, 2, 1];
    }

    this.timerId = setInterval(() => {
      if (!this.isPlaying || this.isMuted) return;

      const scaleIndex = sequence[this.currentStep % sequence.length];
      const freq = scale[scaleIndex];

      // Play main IT synth lead tone
      this.playNote(freq, 0.45, oscType, 0.18);

      // Play soft ambient sub-bass synth pad on measure beats
      if (this.currentStep % 8 === 0) {
        this.playNote(themeKey === 'gal-4' ? 146.83 : 130.81, 0.8, 'sine', 0.22);
      } else if (this.currentStep % 8 === 4) {
        this.playNote(themeKey === 'gal-4' ? 174.61 : 164.81, 0.8, 'triangle', 0.20);
      }

      // Futuristic digital data packet chime every 4 steps
      if (this.currentStep % 4 === 2) {
        this.playNote(1567.98, 0.08, 'sine', 0.04);
      }

      this.currentStep++;
    }, intervalMs);
  }

  public stopAmbientLoop() {
    this.isPlaying = false;
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (muted) {
      this.stopAmbientLoop();
    } else if (!this.isPlaying && this.activeTheme) {
      this.startAmbientLoop(this.activeTheme);
    }
  }

  public toggleMute(): boolean {
    this.setMuted(!this.isMuted);
    return this.isMuted;
  }

  public isCurrentlyMuted(): boolean {
    return this.isMuted;
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
  }
}

export const soundEngine = new SoundEngine();

