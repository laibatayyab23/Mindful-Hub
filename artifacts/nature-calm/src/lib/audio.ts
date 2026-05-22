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

function getMasterGain(): GainNode | null {
  return _masterGain;
}

export type SoundType = "rain" | "ocean" | "birds" | "waterfall" | "wind" | "night" | "piano" | "meditation" | "breathe" | "campfire" | "thunderstorm";

interface SoundInstance {
  stop: () => void;
  setVolume: (vol: number) => void;
}

const activeSounds = new Map<string, SoundInstance>();

function playBreatheTone(ctx: AudioContext, destination: AudioNode): () => void {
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
  osc.connect(destination);
  osc.start();
  lfo.start();

  return () => {
    try { osc.stop(); } catch {}
    try { lfo.stop(); } catch {}
    osc.disconnect();
    lfo.disconnect();
    lfoGain.disconnect();
  };
}

function playNoise(ctx: AudioContext, destination: AudioNode, type: string): () => void {
  const bufferSize = ctx.sampleRate * 2;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const output = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    output[i] = Math.random() * 2 - 1;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  noise.loop = true;

  const filter = ctx.createBiquadFilter();
  const toStop: AudioNode[] = [noise, filter];

  let lfo: OscillatorNode | null = null;

  if (type === "rain") {
    filter.type = "lowpass";
    filter.frequency.value = 1200;
  } else if (type === "ocean") {
    filter.type = "lowpass";
    filter.frequency.value = 400;
    lfo = ctx.createOscillator();
    lfo.type = "sine";
    lfo.frequency.value = 0.08;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 180;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();
    toStop.push(lfo, lfoGain);
  } else if (type === "wind") {
    filter.type = "bandpass";
    filter.frequency.value = 500;
    filter.Q.value = 0.5;
  } else if (type === "waterfall") {
    filter.type = "lowpass";
    filter.frequency.value = 900;
  } else if (type === "campfire") {
    filter.type = "bandpass";
    filter.frequency.value = 700;
    filter.Q.value = 0.3;
    lfo = ctx.createOscillator();
    lfo.type = "sine";
    lfo.frequency.value = 2.5;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 250;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();
    toStop.push(lfo, lfoGain);
  } else if (type === "thunderstorm") {
    filter.type = "lowpass";
    filter.frequency.value = 1400;
    lfo = ctx.createOscillator();
    lfo.type = "sine";
    lfo.frequency.value = 0.05;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 600;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();
    toStop.push(lfo, lfoGain);
  }

  noise.connect(filter);
  filter.connect(destination);
  noise.start();

  return () => {
    try { noise.stop(); } catch {}
    if (lfo) { try { lfo.stop(); } catch {} }
    toStop.forEach(n => { try { n.disconnect(); } catch {} });
  };
}

function playTones(ctx: AudioContext, destination: AudioNode, type: string): () => void {
  const oscs: OscillatorNode[] = [];
  const gains: GainNode[] = [];
  const timers: ReturnType<typeof setInterval>[] = [];

  const baseFreqs =
    type === "meditation" ? [432, 528, 639] :
    type === "piano" ? [261.63, 329.63, 392.0] :
    [600, 800, 1200];

  baseFreqs.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type === "meditation" ? "sine" : type === "piano" ? "triangle" : "sine";
    osc.frequency.value = freq;
    gain.gain.value = 0;

    const timer = setInterval(() => {
      if (ctx.state === "running") {
        const t = ctx.currentTime;
        gain.gain.setTargetAtTime(Math.random() * 0.25, t, 2);
        gain.gain.setTargetAtTime(0, t + 2 + Math.random() * 2, 2);
      }
    }, 5000 + i * 2000);

    osc.connect(gain);
    gain.connect(destination);
    osc.start();
    oscs.push(osc);
    gains.push(gain);
    timers.push(timer);
  });

  return () => {
    timers.forEach(t => clearInterval(t));
    oscs.forEach(osc => { try { osc.stop(); } catch {} osc.disconnect(); });
    gains.forEach(g => g.disconnect());
  };
}

export const audioService = {
  play(type: SoundType, volume = 0.5): () => void {
    if (activeSounds.has(type)) {
      this.stop(type);
    }

    const ctx = getContext();
    if (ctx.state === "suspended") ctx.resume();

    const gainNode = ctx.createGain();
    gainNode.gain.value = volume;
    gainNode.connect(getMasterGain()!);

    let stopFn: () => void;

    if (type === "breathe") {
      stopFn = playBreatheTone(ctx, gainNode);
    } else if (["rain", "ocean", "waterfall", "wind", "campfire", "thunderstorm"].includes(type)) {
      stopFn = playNoise(ctx, gainNode, type);
    } else {
      stopFn = playTones(ctx, gainNode, type);
    }

    const instance: SoundInstance = {
      stop: () => {
        gainNode.gain.setTargetAtTime(0, ctx.currentTime, 0.5);
        setTimeout(() => {
          stopFn();
          try { gainNode.disconnect(); } catch {}
        }, 1200);
        activeSounds.delete(type);
      },
      setVolume: (vol: number) => {
        gainNode.gain.setTargetAtTime(vol, ctx.currentTime, 0.1);
      },
    };

    activeSounds.set(type, instance);
    return instance.stop;
  },

  stop(type: SoundType) {
    const instance = activeSounds.get(type);
    if (instance) instance.stop();
  },

  setVolume(type: SoundType, volume: number) {
    const instance = activeSounds.get(type);
    if (instance) instance.setVolume(volume);
  },

  stopAll() {
    activeSounds.forEach(instance => instance.stop());
    activeSounds.clear();
  },
};
