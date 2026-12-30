import { useEffect, useRef, useState } from 'react';
import { loadState, saveState } from '../utils/storage.js';
import { newSession, sync, toSeconds, formatTime, MODES } from '../utils/timer.js';
import { unlockAudio, playChime, notify } from '../utils/alerts.js';

export function usePomodoro() {
  const [state, setState] = useState(loadState); // lazy initialiser: reads storage once
  const alerted = useRef(state.done?.at);

  // One interval for the app's lifetime; cleanup prevents duplicates
  useEffect(() => {
    const tick = () => setState((s) => sync(s));
    tick();
    const id = setInterval(tick, 250);
    document.addEventListener('visibilitychange', tick);
    return () => {
      clearInterval(id);
      document.removeEventListener('visibilitychange', tick);
    };
  }, []);

  useEffect(() => saveState(state), [state]);

  useEffect(() => {
    if (!state.done || state.done.at === alerted.current) return;
    alerted.current = state.done.at;
    if (state.settings.sound) playChime();
    if (state.settings.notify) notify(`${MODES[state.done.mode]} finished.`);
  }, [state.done, state.settings]);

  useEffect(() => {
    document.title = `${formatTime(state.left)} · ${MODES[state.mode]}`;
  }, [state.left, state.mode]);

  const start = () => {
    unlockAudio();
    setState((s) =>
      s.status === 'running' ? s : { ...s, status: 'running', endAt: Date.now() + s.ms, done: null }
    );
  };

  const pause = () =>
    setState((s) => {
      const now = Date.now();
      const current = sync(s, now);
      if (current.status !== 'running') return current;
      const ms = current.endAt - now;
      return { ...current, status: 'paused', ms, left: toSeconds(ms), endAt: null };
    });

  const reset = () => setState((s) => newSession(s, s.mode));
  const switchMode = (mode) => setState((s) => newSession({ ...s, done: null }, mode));

  const saveSettings = (settings) =>
    setState((s) => {
      const next = { ...s, settings };
      // A running or paused session keeps its original length
      return s.status === 'idle' ? newSession(next, s.mode) : next;
    });

  return { state, start, pause, reset, switchMode, saveSettings };
}
