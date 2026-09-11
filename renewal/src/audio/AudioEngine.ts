class AudioEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private bedGain: GainNode | null = null;
  private oscA: OscillatorNode | null = null;
  soundOn = true;

  private ensure() {
    if (this.ctx) return;
    const Ctx = window.AudioContext || (window as typeof window & { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.ctx = new Ctx();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0;
    this.master.connect(this.ctx.destination);
  }

  async enter(soundOn: boolean) {
    this.soundOn = soundOn;
    this.ensure();
    if (!this.ctx || !this.master) return;
    if (this.ctx.state === "suspended") await this.ctx.resume();
    this.master.gain.setValueAtTime(soundOn ? 0.85 : 0, this.ctx.currentTime);
    if (soundOn) {
      this.playOpen();
      this.startBed();
    }
  }

  setSoundOn(on: boolean) {
    this.soundOn = on;
    if (!this.ctx || !this.master) return;
    this.master.gain.setTargetAtTime(on ? 0.85 : 0, this.ctx.currentTime, 0.04);
    if (on && !this.oscA) this.startBed();
  }

  setMusicPresence(amount: number) {
    if (!this.ctx || !this.bedGain) return;
    const v = 0.04 + Math.max(0, Math.min(1, amount)) * 0.1;
    this.bedGain.gain.setTargetAtTime(v, this.ctx.currentTime, 0.2);
  }

  private playOpen() {
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    const duration = 0.72;
    const buffer = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate * duration), this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i += 1) {
      const t = i / data.length;
      const env = Math.pow(1 - t, 1.6);
      data[i] = (Math.random() * 2 - 1) * env;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    const hp = this.ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.setValueAtTime(2400, now);
    hp.frequency.exponentialRampToValueAtTime(700, now + 0.45);
    const bp = this.ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 3200;
    bp.Q.value = 0.7;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(1.1, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    src.connect(hp);
    hp.connect(bp);
    bp.connect(gain);
    gain.connect(this.master);
    src.start(now);

    const click = this.ctx.createOscillator();
    click.type = "square";
    click.frequency.setValueAtTime(180, now);
    click.frequency.exponentialRampToValueAtTime(60, now + 0.08);
    const clickGain = this.ctx.createGain();
    clickGain.gain.setValueAtTime(0.12, now);
    clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
    click.connect(clickGain);
    clickGain.connect(this.master);
    click.start(now);
    click.stop(now + 0.12);
  }

  private startBed() {
    if (!this.ctx || !this.master || this.oscA) return;
    const g = this.ctx.createGain();
    g.gain.value = 0;
    g.gain.linearRampToValueAtTime(0.05, this.ctx.currentTime + 1.6);
    const make = (freq: number, type: OscillatorType, detune: number) => {
      const osc = this.ctx!.createOscillator();
      osc.type = type;
      osc.frequency.value = freq;
      osc.detune.value = detune;
      osc.connect(g);
      osc.start();
      return osc;
    };
    this.oscA = make(55, "sine", 0);
    make(82.4, "triangle", 8);
    make(164.8, "sine", -6);
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.value = 0.12;
    lfoGain.gain.value = 6;
    lfo.connect(lfoGain);
    lfoGain.connect(this.oscA.frequency);
    lfo.start();
    g.connect(this.master);
    this.bedGain = g;
  }
}

export const audioEngine = new AudioEngine();
