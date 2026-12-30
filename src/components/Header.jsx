export default function Header({ onSettings, open }) {
  const date = new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' });
  return (
    <header className="header">
      <h1>Focus</h1>
      <span className="date">{date}</span>
      <nav>
        <button onClick={onSettings} aria-expanded={open}>Settings</button>
      </nav>
    </header>
  );
}
