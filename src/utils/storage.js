import { initialState, sync, MODES } from './timer.js';

const KEY = 'focus-app-v1';

export function loadState() {
  const fallback = initialState();
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    const valid =
      saved && MODES[saved.mode] && saved.stats && saved.settings &&
      ['idle', 'running', 'paused'].includes(saved.status) &&
      [saved.ms, saved.total, saved.left].every(Number.isFinite) &&
      (saved.status !== 'running' || Number.isFinite(saved.endAt));
    if (!valid) return fallback;
    const state = { ...fallback, ...saved, settings: { ...fallback.settings, ...saved.settings } };
    // An expired session is left for the first tick, so its alert still fires
    return state.status === 'running' && Date.now() >= state.endAt ? state : sync(state);
  } catch {
    return fallback;
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage full or blocked: the app still works for this visit
  }
}
