class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.lastChimeTime = 0;
    this.lastHazardTime = 0;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  playTone(freq, duration, type = 'sine', volume = 0.12, delay = 0) {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playMirrorChime() {
    const now = performance.now();
    if (now - this.lastChimeTime < 110) return;
    this.lastChimeTime = now;
    const notes = [523.25, 587.33, 659.25, 783.99];
    const freq = notes[Math.floor(Math.random() * notes.length)];
    this.playTone(freq, 0.12, 'triangle', 0.05);
  }

  playHazardZap() {
    const now = performance.now();
    if (now - this.lastHazardTime < 260) return;
    this.lastHazardTime = now;
    this.playTone(115, 0.18, 'sawtooth', 0.07);
    this.playTone(86, 0.18, 'square', 0.05, 0.03);
  }

  playBrazierIgnite() {
    this.playTone(329.63, 0.45, 'triangle', 0.12, 0);
    this.playTone(440.0, 0.45, 'sine', 0.1, 0.06);
    this.playTone(659.25, 0.55, 'sine', 0.09, 0.12);
  }

  playLevelComplete() {
    const chord = [523.25, 659.25, 783.99, 1046.5];
    chord.forEach((freq, i) => {
      this.playTone(freq, 0.6, 'triangle', 0.12, i * 0.09);
    });
  }

  playSunsetFail() {
    this.playTone(293.66, 0.4, 'sine', 0.12, 0);
    this.playTone(220.0, 0.6, 'sine', 0.12, 0.2);
  }
}

export const sound = new SoundEngine();
