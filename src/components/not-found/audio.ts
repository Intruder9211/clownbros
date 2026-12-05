/** All sound is synthesised, so there are no audio files. Created only after the visitor asks for it. */
export class SeaAudio {
  private ctx = new AudioContext();
  private master = this.ctx.createGain();
  private noise: AudioBuffer;
  private timer: ReturnType<typeof setInterval>;

  constructor() {
    const { ctx } = this;
    this.master.gain.value = 0.7;
    this.master.connect(ctx.destination);
    this.noise = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
    const data = this.noise.getChannelData(0);
    let last = 0;
    for (let i = 0; i < data.length; i++) {
      last = (last + (Math.random() * 2 - 1) * 0.08) * 0.985;
      data[i] = last + (Math.random() * 2 - 1) * 0.08;
    }
    this.ambience(520, 0.16, 0.13);
    this.ambience(130, 0.4, 0.071); // low wave movement
    this.timer = setInterval(() => Math.random() < 0.45 && this.bubble(), 1400);
    void ctx.resume();
  }

  private ambience(cutoff: number, level: number, rate: number) {
    const { ctx } = this;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = cutoff;
    const gain = ctx.createGain();
    gain.gain.value = level;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = rate;
    const depth = ctx.createGain();
    depth.gain.value = level * 0.65;
    lfo.connect(depth).connect(gain.gain);
    src.connect(filter).connect(gain).connect(this.master);
    src.start();
    lfo.start();
  }

  splash(strength: number) {
    const { ctx } = this;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    src.playbackRate.value = 1.6;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 0.6;
    filter.frequency.setValueAtTime(2600, now);
    filter.frequency.exponentialRampToValueAtTime(320, now + 0.55);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(Math.min(1.8, 0.25 + strength * 1.4), now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
    src.connect(filter).connect(gain).connect(this.master);
    src.start(now, Math.random() * 2, 0.65);
  }

  bubble() {
    const { ctx } = this;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const base = 260 + Math.random() * 420;
    osc.frequency.setValueAtTime(base, now);
    osc.frequency.exponentialRampToValueAtTime(base * 2.3, now + 0.11);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.09, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);
    osc.connect(gain).connect(this.master);
    osc.start(now);
    osc.stop(now + 0.15);
  }

  dispose() {
    clearInterval(this.timer);
    void this.ctx.close();
  }
}
