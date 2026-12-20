const COLORS = ['#d33a3a', '#1b8a4b', '#d9a441', '#2f6fed', '#8b5cf6', '#e11d48', '#0ea5e9', '#f97316'];

export default function burstConfetti(count = 50) {
  if (typeof document === 'undefined') return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

  const layer = document.createElement('div');
  layer.className = 'confetti-layer';
  layer.setAttribute('aria-hidden', 'true');

  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement('i');
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = COLORS[i % COLORS.length];
    piece.style.animationDelay = `${Math.random() * 0.35}s`;
    piece.style.animationDuration = `${1.5 + Math.random() * 1.2}s`;
    piece.style.setProperty('--drift', `${Math.random() * 220 - 110}px`);
    piece.style.setProperty('--spin', `${Math.random() * 720 - 360}deg`);
    layer.appendChild(piece);
  }

  document.body.appendChild(layer);
  setTimeout(() => layer.remove(), 3200);
}