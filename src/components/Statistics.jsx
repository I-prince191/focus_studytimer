import { LONG_BREAK_EVERY } from '../utils/timer.js';

export default function Statistics({ stats, run }) {
  const minutes = Math.round(stats.seconds / 60);
  const inCycle = run % LONG_BREAK_EVERY;
  const filled = run > 0 && inCycle === 0 ? LONG_BREAK_EVERY : inCycle;
  const time = minutes < 60 ? `${minutes}m` : `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
  return (
    <section className="stats" aria-label="Today's statistics">
      <div className="panel"><strong>{stats.count}</strong>Sessions today</div>
      <div className="panel"><strong>{time}</strong>Focus time today</div>
      <div className="panel">
        <strong className="dots" aria-hidden="true">
          {Array.from({ length: LONG_BREAK_EVERY }, (_, i) => <i key={i} className={i < filled ? 'on' : ''} />)}
        </strong>
        {filled} of {LONG_BREAK_EVERY} to long break
      </div>
    </section>
  );
}
