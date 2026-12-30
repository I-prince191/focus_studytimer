import { useState } from 'react';
import { MODES } from '../utils/timer.js';

export default function Settings({ settings, onSave, onClose }) {
  const [draft, setDraft] = useState(settings);
  const set = (key, value) => setDraft((d) => ({ ...d, [key]: value }));

  const submit = (e) => {
    e.preventDefault(); // the browser validates min, max and whole numbers first
    const clean = { ...draft };
    Object.keys(MODES).forEach((k) => (clean[k] = Number(clean[k])));
    onSave(clean);
    onClose();
  };

  const toggleNotify = async (checked) => {
    if (!checked) return set('notify', false);
    const result = await window.Notification?.requestPermission();
    set('notify', result === 'granted');
  };

  return (
    <form className="panel settings" onSubmit={submit}>
      <h2>Durations in minutes</h2>
      {Object.entries(MODES).map(([key, label]) => (
        <label key={key}>
          {label}
          <input type="number" min="1" max="180" required value={draft[key]} onChange={(e) => set(key, e.target.value)} />
        </label>
      ))}
      <label>
        Completion sound
        <input type="checkbox" checked={draft.sound} onChange={(e) => set('sound', e.target.checked)} />
      </label>
      <label>
        Browser notification
        <input type="checkbox" checked={draft.notify} onChange={(e) => toggleNotify(e.target.checked)} />
      </label>
      <p className="hint">A session already in progress keeps its length until you reset it.</p>
      <button className="primary" type="submit">Save settings</button>
    </form>
  );
}
