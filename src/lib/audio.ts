// Synthesized multi-track Web Audio API music player for the New Year 2027 celebration.
// Zero external MP3 dependencies — plays warm, joyful, looping harmonies on user click.

export interface MusicTrack {
  id: 'celestial' | 'celebration' | 'horizon';
  name: string;
  mood: string;
}

export const MUSIC_TRACKS: MusicTrack[] = [
  { id: 'celestial', name: 'Celestial Gold', mood: 'Warm cinematic shimmer' },
  { id: 'celebration', name: 'Celebration Pulse', mood: 'Upbeat New Year groove' },
  { id: 'horizon', name: 'Calm Horizon', mood: 'Gentle ambient piano' },
];

class CinematicAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private enabled = false;
  private volume = 0.42;
  private track: MusicTrack['id'] = 'celestial';
  private step = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public getTrack(): MusicTrack['id'] {
    return this.track;
  }

  public getVolume(): number {
    return this.volume;
  }

  public setVolume(v: number) {
    this.volume = Math.max(0.05, Math.min(1, v));
    if (this.ctx && this.masterGain && this.enabled) {
      this.masterGain.gain.setTargetAtTime(this.volume * 0.45, this.ctx.currentTime, 0.12);
    }
  }

  public setTrack(nextTrack: MusicTrack['id']) {
    this.track = nextTrack;
    this.step = 0;
    if (this.enabled) {
      this.stopLoop();
      this.startLoop();
      this.playChime(587.33, 0.3);
    }
  }

  public toggle(): boolean {
    this.enabled = !this.enabled;
    if (this.enabled) {
      const ctx = this.ensureContext();
      if (!ctx || !this.masterGain) {
        this.enabled = false;
        return false;
      }
      this.masterGain.gain.cancelScheduledValues(ctx.currentTime);
      this.masterGain.gain.setTargetAtTime(this.volume * 0.45, ctx.currentTime, 0.35);
      this.startLoop();
      this.playChime(523.25, 0.35);
    } else {
      this.stopLoop();
      if (this.ctx && this.masterGain) {
        this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
        this.masterGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.25);
      }
    }
    return this.enabled;
  }

  private playNote(
    freq: number,
    duration: number,
    gainPeak: number,
    type: OscillatorType = 'sine',
    delay = 0
  ) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(type === 'triangle' ? 1600 : 2400, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + duration + 0.06);
  }

  private startLoop() {
    this.stopLoop();
    const interval = this.track === 'celebration' ? 260 : this.track === 'celestial' ? 420 : 620;

    const tick = () => {
      if (!this.enabled || !this.ctx) return;
      const s = this.step;

      if (this.track === 'celestial') {
        // Warm Dmaj9 -> Bm9 -> Gmaj7 -> A6 cinematic shimmering arpeggio
        const chords = [
          [293.66, 369.99, 440.0, 554.37, 659.25],
          [246.94, 293.66, 369.99, 440.0, 587.33],
          [196.0, 293.66, 369.99, 493.88, 587.33],
          [220.0, 277.18, 369.99, 440.0, 554.37],
        ];
        const bar = Math.floor(s / 8) % chords.length;
        const chord = chords[bar];
        const idx = s % 8;
        if (idx === 0) {
          this.playNote(chord[0] / 2, 3.2, 0.16, 'sine');
          this.playNote(chord[1], 2.8, 0.06, 'triangle');
        }
        const note = chord[idx % chord.length];
        this.playNote(note, 1.35, 0.1, 'sine');
        if (idx === 4) {
          this.playNote(chord[chord.length - 1] * 2, 1.2, 0.04, 'sine');
        }
      } else if (this.track === 'celebration') {
        // Joyful upbeat New Year sparkle groove (C - G - Am - F)
        const bass = [130.81, 196.0, 220.0, 174.61];
        const arp = [
          [523.25, 659.25, 783.99, 1046.5],
          [392.0, 493.88, 587.33, 783.99],
          [440.0, 523.25, 659.25, 880.0],
          [349.23, 440.0, 523.25, 698.46],
        ];
        const bar = Math.floor(s / 8) % 4;
        const beat = s % 8;
        if (beat === 0 || beat === 4) {
          this.playNote(bass[bar], 0.52, 0.19, 'triangle');
        }
        if (beat % 2 === 0) {
          this.playNote(arp[bar][beat / 2], 0.42, 0.1, 'sine');
        } else {
          this.playNote(arp[bar][(beat + 1) % 4] * 0.5, 0.3, 0.055, 'triangle');
        }
        if (beat === 6) {
          this.playNote(arp[bar][3], 0.55, 0.06, 'sine', 0.08);
        }
      } else {
        // Calm Horizon — gentle soft piano-like chords
        const progressions = [
          [261.63, 329.63, 392.0, 493.88],
          [220.0, 261.63, 329.63, 392.0],
          [174.61, 220.0, 261.63, 329.63],
          [196.0, 246.94, 293.66, 392.0],
        ];
        const bar = Math.floor(s / 4) % progressions.length;
        const chord = progressions[bar];
        const beat = s % 4;
        if (beat === 0) {
          chord.forEach((f, i) => {
            this.playNote(f, 2.3, 0.065, 'sine', i * 0.06);
          });
        } else {
          this.playNote(chord[beat] * 2, 1.4, 0.05, 'sine');
        }
      }

      this.step += 1;
    };

    tick();
    this.timerId = window.setInterval(tick, interval);
  }

  private stopLoop() {
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  public playChime(baseFreq = 587.33, volume = 0.35) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const notes = [baseFreq, baseFreq * 1.25, baseFreq * 1.5];
    notes.forEach((f, i) => {
      this.playNote(f, 1.4, volume * 0.14, 'sine', i * 0.075);
    });
  }

  public playFireworkBurst() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const bufferSize = Math.floor(ctx.sampleRate * 0.38);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.095));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(950 + Math.random() * 700, now);
    filter.Q.value = 1.1;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.16, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(now);
  }
}

export const cinematicAudio = new CinematicAudio();
