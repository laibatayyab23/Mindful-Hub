let _audioContext: AudioContext | null = null;
let _masterGain: GainNode | null = null;

function getContext(): AudioContext {
  if (!_audioContext) {
    _audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    _masterGain = _audioContext.createGain();
    _masterGain.connect(_audioContext.destination);
    _masterGain.gain.value = 0.6;
  }
  return _audioContext;
}

function getMasterGain(): GainNode | null { return _masterGain; }

export type SoundType = "rain" | "ocean" | "birds" | "waterfall" | "campfire" | "thunderstorm" | "wind" | "night" | "lofi" | "meditation" | "breathe";

interface SoundInstance {
  stop: () => void;
  setVolume: (vol: number) => void;
}

const activeSounds = new Map<string, SoundInstance>();

function playBreatheTone(ctx: AudioContext, dest: AudioNode): () => void {
  const osc = ctx.createOscillator();
  osc.type = "sine";
  osc.frequency.value = 174;
  const lfo = ctx.createOscillator();
  lfo.type = "sine";
  lfo.frequency.value = 0.1;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 10;
  lfo.connect(lfoGain);
  lfoGain.connect(osc.frequency);
  osc.connect(dest);
  osc.start();
  lfo.start();
  return () => {
    try { osc.stop(); } catch {}
    try { lfo.stop(); } catch {}
  };
}

function playNoise(ctx: AudioContext, dest: AudioNode, type: string): () => void {
  const bufferSize = ctx.sampleRate * 2;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  noise.loop = true;
  const filter = ctx.createBiquadFilter();
  const extras: AudioNode[] = [];
  let lfo: OscillatorNode | null = null;

  if (type === "rain") {
    filter.type = "lowpass";
    filter.frequency.value = 1200;
  } else if (type === "ocean") {
    filter.type = "lowpass";
    filter.frequency.value = 400;
    lfo = ctx.createOscillator();
    lfo.type = "sine";
    lfo.frequency.value = 0.07;
    const lg = ctx.createGain();
    lg.gain.value = 170;
    lfo.connect(lg);
    lg.connect(filter.frequency);
    lfo.start();
    extras.push(lfo, lg);
  } else if (type === "waterfall") {
    filter.type = "lowpass";
    filter.frequency.value = 900;
  } else if (type === "wind") {
    filter.type = "bandpass";
    filter.frequency.value = 500;
    filter.Q.value = 0.5;
  } else if (type === "campfire") {
    filter.type = "bandpass";
    filter.frequency.value = 700;
    filter.Q.value = 0.3;
    lfo = ctx.createOscillator();
    lfo.type = "sine";
    lfo.frequency.value = 2.5;
    const lg = ctx.createGain();
    lg.gain.value = 250;
    lfo.connect(lg);
    lg.connect(filter.frequency);
    lfo.start();
    extras.push(lfo, lg);
  } else if (type === "thunderstorm") {
    filter.type = "lowpass";
    filter.frequency.value = 1400;
    lfo = ctx.createOscillator();
    lfo.type = "sine";
    lfo.frequency.value = 0.05;
    const lg = ctx.createGain();
    lg.gain.value = 600;
    lfo.connect(lg);
    lg.connect(filter.frequency);
    lfo.start();
    extras.push(lfo, lg);
  }

  noise.connect(filter);
  filter.connect(dest);
  noise.start();

  return () => {
    try { noise.stop(); } catch {}
    if (lfo) try { lfo.stop(); } catch {}
    try { filter.disconnect(); } catch {}
    extras.forEach(n => { try { n.disconnect(); } catch {} });
  };
}

function playTones(ctx: AudioContext, dest: AudioNode, type: string): () => void {
  const configs =
    type === "meditation" ? [{ f: 432, t: "sine" as OscillatorType }, { f: 528, t: "sine" as OscillatorType }, { f: 639, t: "sine" as OscillatorType }] :
    type === "lofi" ? [{ f: 261.63, t: "triangle" as OscillatorType }, { f: 329.63, t: "triangle" as OscillatorType }, { f: 392.0, t: "sawtooth" as OscillatorType }] :
    type === "night" ? [{ f: 800, t: "sine" as OscillatorType }, { f: 1200, t: "sine" as OscillatorType }, { f: 600, t: "sine" as OscillatorType }] :
    [{ f: 300, t: "sine" as OscillatorType }];

  const oscs: OscillatorNode[] = [];
  const gains: GainNode[] = [];
  const timers: ReturnType<typeof setInterval>[] = [];

  configs.forEach(({ f, t }, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = t;
    osc.frequency.value = f;
    gain.gain.value = 0;
    const timer = setInterval(() => {
      if (ctx.state === "running") {
        const now = ctx.currentTime;
        gain.gain.setTargetAtTime(Math.random() * 0.2, now, 2);
        gain.gain.setTargetAtTime(0, now + 2 + Math.random() * 2, 2);
      }
    }, 5000 + i * 1800);
    osc.connect(gain);
    gain.connect(dest);
    osc.start();
    oscs.push(osc);
    gains.push(gain);
    timers.push(timer);
  });

  return () => {
    timers.forEach(t => clearInterval(t));
    oscs.forEach(o => { try { o.stop(); } catch {} o.disconnect(); });
    gains.forEach(g => g.disconnect());
  };
}

export const audioService = {
  play(type: SoundType, volume = 0.5): () => void {
    if (activeSounds.has(type)) this.stop(type);
    const ctx = getContext();
    if (ctx.state === "suspended") ctx.resume();
    const gainNode = ctx.createGain();
    gainNode.gain.value = volume;
    gainNode.connect(getMasterGain()!);

    const noiseTypes = ["rain", "ocean", "waterfall", "wind", "campfire", "thunderstorm"];
    let stopFn: () => void;
    if (type === "breathe") stopFn = playBreatheTone(ctx, gainNode);
    else if (noiseTypes.includes(type)) stopFn = playNoise(ctx, gainNode, type);
    else stopFn = playTones(ctx, gainNode, type);

    const instance: SoundInstance = {
      stop: () => {
        gainNode.gain.setTargetAtTime(0, ctx.currentTime, 0.5);
        setTimeout(() => { stopFn(); try { gainNode.disconnect(); } catch {} }, 1200);
        activeSounds.delete(type);
      },
      setVolume: (vol: number) => gainNode.gain.setTargetAtTime(vol, ctx.currentTime, 0.1),
    };
    activeSounds.set(type, instance);
    return instance.stop;
  },

  stop(type: SoundType) { activeSounds.get(type)?.stop(); },
  setVolume(type: SoundType, v: number) { activeSounds.get(type)?.setVolume(v); },
  stopAll() { activeSounds.forEach(i => i.stop()); activeSounds.clear(); },
};
