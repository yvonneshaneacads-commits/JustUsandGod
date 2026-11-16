/**
 * A very quiet, generative ambient pad — no audio files, no autoplay.
 * It only starts when someone presses the music button.
 */

let context: AudioContext | null = null;
let master: GainNode | null = null;
let filter: BiquadFilterNode | null = null;
let timer: number | null = null;
let step = 0;

const CHORDS: number[][] = [
  [146.83, 220.0, 277.18, 369.99], // Dmaj7
  [123.47, 185.0, 246.94, 293.66], // Bm7
  [98.0, 146.83, 196.0, 246.94], // Gmaj
  [110.0, 164.81, 220.0, 329.63], // A
];

function playPhrase() {
  if (!context || !filter) return;
  const now = context.currentTime + 0.05;
  const chord = CHORDS[step % CHORDS.length];
  step += 1;

  chord.forEach((frequency, index) => {
    const oscillator = context!.createOscillator();
    const gain = context!.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    const level = 0.085 - index * 0.012;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(level, now + 1.8);
    gain.gain.setValueAtTime(level, now + 5.2);
    gain.gain.linearRampToValueAtTime(0.0001, now + 8.6);
    oscillator.connect(gain).connect(filter!);
    oscillator.start(now);
    oscillator.stop(now + 8.8);
  });

  const bell = context.createOscillator();
  const bellGain = context.createGain();
  bell.type = "triangle";
  bell.frequency.value = chord[step % chord.length] * 2;
  bellGain.gain.setValueAtTime(0.0001, now + 1.4);
  bellGain.gain.linearRampToValueAtTime(0.045, now + 1.9);
  bellGain.gain.exponentialRampToValueAtTime(0.0001, now + 5.4);
  bell.connect(bellGain).connect(filter);
  bell.start(now + 1.4);
  bell.stop(now + 5.6);
}

export function startAmbient() {
  if (context) {
    void context.resume();
    return;
  }
  const AudioCtor = window.AudioContext;
  if (!AudioCtor) return;

  context = new AudioCtor();
  master = context.createGain();
  master.gain.setValueAtTime(0.0001, context.currentTime);
  master.gain.exponentialRampToValueAtTime(0.22, context.currentTime + 4);
  master.connect(context.destination);

  filter = context.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 1500;
  filter.Q.value = 0.4;
  filter.connect(master);

  const delay = context.createDelay(1);
  delay.delayTime.value = 0.48;
  const feedback = context.createGain();
  feedback.gain.value = 0.24;
  const wet = context.createGain();
  wet.gain.value = 0.28;
  filter.connect(delay);
  delay.connect(feedback);
  feedback.connect(delay);
  delay.connect(wet);
  wet.connect(master);

  void context.resume();
  playPhrase();
  timer = window.setInterval(playPhrase, 8000);
}

export function stopAmbient() {
  if (timer) {
    window.clearInterval(timer);
    timer = null;
  }
  if (!context || !master) return;
  const closing = context;
  const gain = master;
  try {
    gain.gain.cancelScheduledValues(closing.currentTime);
    gain.gain.setValueAtTime(Math.max(gain.gain.value, 0.0001), closing.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, closing.currentTime + 0.9);
  } catch {
    /* ignore */
  }
  master = null;
  filter = null;
  context = null;
  window.setTimeout(() => {
    void closing.close().catch(() => undefined);
  }, 1100);
}

export function ambientIsPlaying() {
  return Boolean(context);
}
