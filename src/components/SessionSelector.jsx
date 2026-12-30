import { MODES } from '../utils/timer.js';

export default function SessionSelector({ mode, onChange }) {
  return (
    <div className="selector" role="group" aria-label="Session type">
      {Object.entries(MODES).map(([key, label]) => (
        // Clicking the active tab does nothing, so progress is not lost by accident
        <button key={key} aria-pressed={mode === key} onClick={() => mode !== key && onChange(key)}>
          {label}
        </button>
      ))}
    </div>
  );
}
