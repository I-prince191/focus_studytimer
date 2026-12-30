let audio;

// Browsers only allow audio after a user action, so call this from a click
export function unlockAudio() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  audio ??= new Ctx();
  audio.resume();
}

export function playChime() {
  if (!audio) return;
  [660, 880].forEach((frequency, i) => {
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    const start = audio.currentTime + i * 0.25;
    osc.frequency.value = frequency;
    gain.gain.setValueAtTime(0.2, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.6);
    osc.connect(gain).connect(audio.destination);
    osc.start(start);
    osc.stop(start + 0.6);
  });
}

export function notify(body) {
  try {
    if (window.Notification?.permission === 'granted') new Notification('Focus', { body });
  } catch {
    // Some mobile browsers do not allow this constructor
  }
}
