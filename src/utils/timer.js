export const MODES = { focus: 'Focus', short: 'Short break', long: 'Long break' };
export const DEFAULTS = { focus: 25, short: 5, long: 15, sound: true, notify: false };
export const LONG_BREAK_EVERY = 4;

export const todayKey = (time = Date.now()) => new Date(time).toDateString(); // local date
export const toSeconds = (ms) => Math.max(0, Math.ceil(ms / 1000));

export function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

// A fresh, not-yet-started session
export function newSession(state, mode) {
  const ms = state.settings[mode] * 60000;
  return { ...state, mode, status: 'idle', total: ms, ms, left: ms / 1000, endAt: null };
}

export function initialState() {
  const base = {
    settings: DEFAULTS,
    stats: { date: todayKey(), count: 0, seconds: 0 },
    run: 0, // completed focus sessions, used to schedule long breaks
    done: null, // the most recently finished session
  };
  return newSession(base, 'focus');
}

// Pure function: brings state up to date. Returns the SAME object if nothing changed.
export function sync(state, now = Date.now()) {
  let next = state;
  if (next.stats.date !== todayKey(now)) {
    next = { ...next, stats: { date: todayKey(now), count: 0, seconds: 0 } };
  }
  if (next.status !== 'running') return next;

  if (now < next.endAt) {
    const left = toSeconds(next.endAt - now);
    return left === next.left ? next : { ...next, left };
  }

  // Session finished
  const { mode, endAt, total } = next;
  let { run, stats } = next;
  if (mode === 'focus') {
    run += 1;
    // Count it only if it ended today
    if (todayKey(endAt) === stats.date) {
      stats = { ...stats, count: stats.count + 1, seconds: stats.seconds + total / 1000 };
    }
  }
  const following = mode !== 'focus' ? 'focus' : run % LONG_BREAK_EVERY === 0 ? 'long' : 'short';
  return newSession({ ...next, run, stats, done: { mode, at: endAt } }, following);
}
