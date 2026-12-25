/**
 * AVERY DEVIS AGENCY — TACTILE SOUND & HAPTIC ENGINE
 * ------------------------------------------------------------------
 * Pure Web Audio API synthesis (zero external audio files, zero latency).
 * Safely falls back on browsers without Vibration API or AudioContext.
 */

const SFX_STORAGE_KEY = 'avery_devis_sfx_enabled';

let audioCtx = null;
let sfxEnabled = (() => {
  if (typeof window === 'undefined') return true;
  try {
    const saved = localStorage.getItem(SFX_STORAGE_KEY);
    return saved === null ? true : saved === 'true';
  } catch {
    return true;
  }
})();

const listeners = new Set();

const notifyListeners = () => {
  listeners.forEach((cb) => cb(sfxEnabled));
};

export const isSfxEnabled = () => sfxEnabled;

export const setSfxEnabled = (enabled) => {
  sfxEnabled = Boolean(enabled);
  try {
    localStorage.setItem(SFX_STORAGE_KEY, String(sfxEnabled));
  } catch {
    // Ignore storage errors
  }
  notifyListeners();
  if (sfxEnabled) {
    playClickSound();
  }
};

export const subscribeSfx = (cb) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};

const getAudioContext = () => {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
};

/**
 * Trigger safe haptic vibration on supported devices (Android / mobile browsers).
 */
export const triggerHaptic = (pattern = 18) => {
  if (!sfxEnabled) return;
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      navigator.vibrate(pattern);
    } catch {
      // Ignore vibration permission restrictions
    }
  }
};

/**
 * Crisp luxury tactile micro-click (dual-layer soft detent + subtle high tick).
 */
export const playClickSound = () => {
  if (!sfxEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // Warm soft body tap
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(680, now);
  osc.frequency.exponentialRampToValueAtTime(190, now + 0.042);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.14, now + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.048);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.052);

  // Subtle crisp top harmonic tick
  const tick = ctx.createOscillator();
  const tickGain = ctx.createGain();
  tick.type = 'sine';
  tick.frequency.setValueAtTime(1850, now);
  tick.frequency.exponentialRampToValueAtTime(920, now + 0.018);

  tickGain.gain.setValueAtTime(0.001, now);
  tickGain.gain.linearRampToValueAtTime(0.045, now + 0.002);
  tickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.022);

  tick.connect(tickGain);
  tickGain.connect(ctx.destination);
  tick.start(now);
  tick.stop(now + 0.025);

  triggerHaptic(18);
};

/**
 * Silky ascending pop-up sound for category opens, menus, and panels.
 */
export const playPopSound = () => {
  if (!sfxEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // Primary bubble-pop sweep
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(340, now);
  osc.frequency.exponentialRampToValueAtTime(760, now + 0.095);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.16, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.14);

  // Subtle glass overtone shimmer
  const shimmer = ctx.createOscillator();
  const shimmerGain = ctx.createGain();
  shimmer.type = 'triangle';
  shimmer.frequency.setValueAtTime(1040, now + 0.025);
  shimmer.frequency.exponentialRampToValueAtTime(1320, now + 0.11);

  shimmerGain.gain.setValueAtTime(0.001, now + 0.025);
  shimmerGain.gain.linearRampToValueAtTime(0.055, now + 0.045);
  shimmerGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

  shimmer.connect(shimmerGain);
  shimmerGain.connect(ctx.destination);
  shimmer.start(now + 0.025);
  shimmer.stop(now + 0.16);

  triggerHaptic([14, 24, 22]);
};

/**
 * Soft descending dismiss pop when closing a menu or returning to categories.
 */
export const playCloseSound = () => {
  if (!sfxEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(560, now);
  osc.frequency.exponentialRampToValueAtTime(280, now + 0.085);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.11, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.11);

  triggerHaptic(12);
};
