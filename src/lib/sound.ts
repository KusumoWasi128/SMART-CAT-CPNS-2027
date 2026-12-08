// Offline Web Audio API tactile sound synthesizer (no external audio files needed)
let audioCtx: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx) {
      audioCtx = new AudioCtx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.06,
  delay = 0
) {
  const ctx = getContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);

  gain.gain.setValueAtTime(0.001, ctx.currentTime + delay);
  gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + delay + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(ctx.currentTime + delay);
  osc.stop(ctx.currentTime + delay + duration + 0.02);
}

export const soundFX = {
  click(enabled: boolean) {
    if (!enabled) return;
    playTone(520, 0.045, 'sine', 0.035);
  },
  correct(enabled: boolean) {
    if (!enabled) return;
    playTone(523.25, 0.12, 'triangle', 0.06, 0);
    playTone(659.25, 0.16, 'triangle', 0.06, 0.08);
  },
  wrong(enabled: boolean) {
    if (!enabled) return;
    playTone(260, 0.14, 'sine', 0.05, 0);
    playTone(210, 0.18, 'sine', 0.05, 0.1);
  },
  complete(enabled: boolean) {
    if (!enabled) return;
    playTone(523.25, 0.12, 'triangle', 0.06, 0);
    playTone(659.25, 0.12, 'triangle', 0.06, 0.1);
    playTone(783.99, 0.24, 'triangle', 0.07, 0.2);
  },
  warning(enabled: boolean) {
    if (!enabled) return;
    playTone(440, 0.12, 'sine', 0.05, 0);
  },
};
