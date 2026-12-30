export default function TimerControls({ status, onStart, onPause, onReset }) {
  const running = status === 'running';
  return (
    <div className="controls">
      <button className="primary" onClick={running ? onPause : onStart}>
        {running ? 'Pause' : status === 'paused' ? 'Resume' : 'Start'}
      </button>
      <button onClick={onReset}>Reset</button>
    </div>
  );
}
