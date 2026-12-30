import { useState } from 'react';
import { usePomodoro } from './hooks/usePomodoro.js';
import Header from './components/Header.jsx';
import SessionSelector from './components/SessionSelector.jsx';
import Timer from './components/Timer.jsx';
import TimerControls from './components/TimerControls.jsx';
import Settings from './components/Settings.jsx';
import Statistics from './components/Statistics.jsx';

const MOTTOS = {
  focus: 'One task. Give it your full attention.',
  short: 'Stand up, stretch, look far away.',
  long: 'You have earned a real break.',
};

export default function App() {
  const { state, start, pause, reset, switchMode, saveSettings } = usePomodoro();
  const [open, setOpen] = useState(false);
  const { mode, status, left, total, done } = state;

  return (
    <div className="app" data-mode={mode}>
      <Header open={open} onSettings={() => setOpen((v) => !v)} />
      {open && <Settings settings={state.settings} onSave={saveSettings} onClose={() => setOpen(false)} />}
      <main className="panel">
        <SessionSelector mode={mode} onChange={switchMode} />
        <Timer left={left} total={total} mode={mode} status={status} />
        <TimerControls status={status} onStart={start} onPause={pause} onReset={reset} />
        <p className="message" role="status">
          {done ? (done.mode === 'focus' ? 'Focus session complete. Nice work.' : 'Break over. Ready when you are.') : MOTTOS[mode]}
        </p>
      </main>
      <Statistics stats={state.stats} run={state.run} />
    </div>
  );
}
