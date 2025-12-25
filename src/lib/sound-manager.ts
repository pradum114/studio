
"use client";

// C-Major scale frequencies for a few octaves
const FREQUENCIES = [
  // C4-B4
  261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88,
  // C5-B5
  523.25, 587.33, 659.26, 698.46, 783.99, 880.00, 987.77,
  // C6-B6
  1046.50, 1174.66, 1318.51, 1396.91, 1567.98, 1760.00, 1975.53,
  // C7-B7
  2093.00, 2349.32, 2637.02, 2793.83, 3135.96, 3520.00, 3951.07,
  // C8-B8
  4186.01, 4698.63, 5274.04, 5587.65, 6271.93, 7040.00, 7902.13
];


export class SoundManager {
  private audioContext: AudioContext | null = null;
  private isInitialized = false;

  constructor() {
    if (typeof window !== "undefined") {
      // Defer AudioContext creation until a user interaction
    }
  }

  // Initialize must be called from a user-initiated event (e.g., click)
  init() {
    if (this.isInitialized || typeof window === "undefined") {
      return;
    }
    this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    this.isInitialized = true;
  }

  private playTone(frequency: number, duration: number, type: OscillatorType = 'sine') {
    if (!this.audioContext) return;

    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);

    // ADSR-like envelope for a more musical tone
    const now = this.audioContext.currentTime;
    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.7, now + 0.01); // Attack
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + duration); // Decay/Release

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.start(now);
    oscillator.stop(now + duration);
  }

  playClick(index: number) {
    const frequency = FREQUENCIES[index % FREQUENCIES.length];
    this.playTone(frequency, 0.3, 'triangle');
  }

  playSuccess() {
    if (!this.audioContext) return;
    const now = this.audioContext.currentTime;
    this.playTone(523.25, 0.1, 'sine'); // C5
    setTimeout(() => this.playTone(659.25, 0.1, 'sine'), 100); // E5
    setTimeout(() => this.playTone(783.99, 0.1, 'sine'), 200); // G5
  }

  playFail() {
     if (!this.audioContext) return;
    const now = this.audioContext.currentTime;
    const osc1 = this.audioContext.createOscillator();
    const osc2 = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(160, now);
    
    osc2.type = 'sawtooth';
    osc2.frequency.setValueAtTime(155, now);

    gainNode.gain.setValueAtTime(0.3, now);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

    osc1.connect(gainNode);
    osc2.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.5);
    osc2.stop(now + 0.5);
  }

  playStartGame() {
    if (!this.audioContext) return;
    const now = this.audioContext.currentTime;
    const osc = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    osc.type = 'sawtooth';
    gainNode.gain.setValueAtTime(0.001, now);
    gainNode.gain.exponentialRampToValueAtTime(0.3, now + 0.05);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

    osc.frequency.setValueAtTime(200, now);
    osc.frequency.exponentialRampToValueAtTime(1000, now + 0.2);

    osc.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    osc.start(now);
    osc.stop(now + 0.3);
  }
}
