// Procedural Japanese Web Audio API sound engine (zero external audio files).
// Synthesizes ambient guiding wind, Hirajoshi pentatonic koto plucks, wooden hanko seal knocks, and taiko swells.

let ctx: AudioContext | null = null;
let windGain: GainNode | null = null;
let windFilter: BiquadFilterNode | null = null;
let windSource: AudioBufferSourceNode | null = null;

function ensureCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioCtor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtor) return null;
  if (!ctx) ctx = new AudioCtor();
  if (ctx.state === "suspended") {
    void ctx.resume().catch(() => undefined);
  }
  return ctx;
}

export function startAmbientWind(enabled: boolean): void {
  if (!enabled) return;
  const c = ensureCtx();
  if (!c || windSource) return;

  const bufferSize = c.sampleRate * 2;
  const noiseBuffer = c.createBuffer(1, bufferSize, c.sampleRate);
  const data = noiseBuffer.getChannelData(0);
  let lastOut = 0;
  for (let i = 0; i < bufferSize; i++) {
    const white = Math.random() * 2 - 1;
    data[i] = (lastOut + 0.02 * white) / 1.02;
    lastOut = data[i];
  }

  const src = c.createBufferSource();
  src.buffer = noiseBuffer;
  src.loop = true;

  const filter = c.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(340, c.currentTime);
  filter.Q.setValueAtTime(1.4, c.currentTime);

  const gain = c.createGain();
  gain.gain.setValueAtTime(0.001, c.currentTime);
  gain.gain.linearRampToValueAtTime(0.035, c.currentTime + 0.8);

  src.connect(filter);
  filter.connect(gain);
  gain.connect(c.destination);
  src.start();

  windSource = src;
  windFilter = filter;
  windGain = gain;
}

export function stopAmbientWind(): void {
  if (!ctx || !windGain || !windSource) return;
  try {
    windGain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.25);
    const src = windSource;
    window.setTimeout(() => {
      try {
        src.stop();
        src.disconnect();
      } catch {
        // Ignore stopped node
      }
    }, 280);
  } catch {
    // Ignore audio cleanup error
  }
  windSource = null;
  windFilter = null;
  windGain = null;
}

export function playWindGust(enabled: boolean): void {
  if (!enabled) return;
  const c = ensureCtx();
  if (!c) return;
  if (!windSource) startAmbientWind(true);
  if (!windFilter || !windGain) return;

  const now = c.currentTime;
  windFilter.frequency.cancelScheduledValues(now);
  windFilter.frequency.setValueAtTime(340, now);
  windFilter.frequency.exponentialRampToValueAtTime(980, now + 0.35);
  windFilter.frequency.exponentialRampToValueAtTime(320, now + 1.45);

  windGain.gain.cancelScheduledValues(now);
  windGain.gain.setValueAtTime(0.035, now);
  windGain.gain.linearRampToValueAtTime(0.11, now + 0.3);
  windGain.gain.linearRampToValueAtTime(0.035, now + 1.5);
}

// Hirajoshi pentatonic frequencies (D4, Eb4, G4, A4, Bb4, D5)
const HIRAJOSHI = [293.66, 311.13, 392.0, 440.0, 466.16, 587.33];

export function playKotoPluck(noteIndex: number, enabled: boolean): void {
  if (!enabled) return;
  const c = ensureCtx();
  if (!c) return;

  const now = c.currentTime;
  const freq = HIRAJOSHI[Math.abs(noteIndex) % HIRAJOSHI.length];

  const osc = c.createOscillator();
  const harmonic = c.createOscillator();
  const gain = c.createGain();

  osc.type = "triangle";
  osc.frequency.setValueAtTime(freq, now);

  harmonic.type = "sine";
  harmonic.frequency.setValueAtTime(freq * 2, now);

  gain.gain.setValueAtTime(0.08, now);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.85);

  osc.connect(gain);
  harmonic.connect(gain);
  gain.connect(c.destination);

  osc.start(now);
  harmonic.start(now);
  osc.stop(now + 0.9);
  harmonic.stop(now + 0.9);
}

export function playSealKnock(enabled: boolean): void {
  if (!enabled) return;
  const c = ensureCtx();
  if (!c) return;

  const now = c.currentTime;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(210, now);
  osc.frequency.exponentialRampToValueAtTime(82, now + 0.085);

  gain.gain.setValueAtTime(0.12, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

  osc.connect(gain);
  gain.connect(c.destination);
  osc.start(now);
  osc.stop(now + 0.12);
}

export function playTaikoSwell(enabled: boolean): void {
  if (!enabled) return;
  const c = ensureCtx();
  if (!c) return;

  const now = c.currentTime;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(98, now);
  osc.frequency.exponentialRampToValueAtTime(46, now + 0.6);

  gain.gain.setValueAtTime(0.16, now);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.72);

  osc.connect(gain);
  gain.connect(c.destination);
  osc.start(now);
  osc.stop(now + 0.75);
}
