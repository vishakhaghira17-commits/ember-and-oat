import { useMemo } from 'react';
import { useStore } from '../context/StoreContext';

const CONFETTI_COLORS = ['#B86B35', '#D6A878', '#2C1E16', '#E8C9A8', '#7B4F30', '#F3ECE1'];
const HEART_SYMBOLS = ['♥', '✦', '♥', '☕', '♥', '✦'];

export default function ParticleBurst() {
  const { burst } = useStore();

  const particles = useMemo(() => {
    if (!burst) return [];
    const count = burst.kind === 'hearts' ? 14 : 26;
    return Array.from({ length: count }, (_, i) => {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const dist = burst.kind === 'hearts' ? 56 + Math.random() * 88 : 90 + Math.random() * 170;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist - (burst.kind === 'hearts' ? 70 : 40);
      const rot = (Math.random() - 0.5) * 420;
      const delay = Math.random() * 0.08;
      const color = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
      const symbol = burst.kind === 'hearts' ? HEART_SYMBOLS[i % HEART_SYMBOLS.length] : null;
      const isBean = burst.kind === 'confetti' && i % 4 === 0;
      return { i, dx, dy, rot, delay, color, symbol, isBean };
    });
  }, [burst]);

  if (!burst) return null;

  return (
    <div
      key={burst.id}
      className="particle-burst"
      style={{ left: burst.x, top: burst.y }}
      aria-hidden="true"
    >
      {particles.map((p) => (
        <span
          key={p.i}
          className={`particle ${p.symbol ? 'particle-symbol' : p.isBean ? 'particle-bean' : 'particle-dot'}`}
          style={{
            color: p.color,
            backgroundColor: p.symbol ? 'transparent' : p.color,
            '--dx': `${p.dx}px`,
            '--dy': `${p.dy}px`,
            '--rot': `${p.rot}deg`,
            animationDelay: `${p.delay}s`,
          }}
        >
          {p.symbol || ''}
        </span>
      ))}
    </div>
  );
}
