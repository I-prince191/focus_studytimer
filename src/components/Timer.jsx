import { formatTime, MODES } from '../utils/timer.js';

export default function Timer({ left, total, mode, status }) {
  const progress = 1 - left / (total / 1000);
  return (
    <div className="dial">
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle className="track" cx="50" cy="50" r="46" />
        <circle className="ring" cx="50" cy="50" r="46" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - progress} />
      </svg>
      <div className="readout">
        <div role="timer" aria-label={`${MODES[mode]} time remaining`} className="time">{formatTime(left)}</div>
        <p>{status === 'idle' ? 'Ready' : status === 'paused' ? 'Paused' : `${Math.floor(progress * 100)}% complete`}</p>
      </div>
    </div>
  );
}
