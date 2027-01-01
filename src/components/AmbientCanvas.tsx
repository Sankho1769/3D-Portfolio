import { useEffect, useRef } from 'react';

interface AmbientCanvasProps {
  variant: 'nature' | 'city' | 'smart';
  count?: number;
}

const PALETTES = {
  nature: ['rgba(248, 240, 200, 0.55)', 'rgba(186, 224, 152, 0.48)', 'rgba(220, 230, 214, 0.35)'],
  city: ['rgba(255, 212, 140, 0.5)', 'rgba(212, 154, 90, 0.42)', 'rgba(242, 240, 232, 0.28)'],
  smart: ['rgba(118, 220, 229, 0.62)', 'rgba(0, 175, 192, 0.45)', 'rgba(248, 250, 248, 0.35)'],
};

export function AmbientCanvas({ variant, count = 34 }: AmbientCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const colors = PALETTES[variant];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * (width || 1200),
      y: Math.random() * (height || 800),
      r: variant === 'smart' ? 1.1 + Math.random() * 2.1 : 1.4 + Math.random() * 2.8,
      vx: variant === 'city' ? (Math.random() - 0.5) * 0.22 : (Math.random() - 0.35) * 0.35,
      vy: variant === 'smart' ? -0.35 - Math.random() * 0.5 : -0.18 - Math.random() * 0.34,
      phase: Math.random() * Math.PI * 2,
      color: colors[i % colors.length],
    }));

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);
      const time = t * 0.001;

      for (const p of particles) {
        p.x += p.vx + Math.sin(time + p.phase) * 0.16;
        p.y += p.vy;

        if (p.y < -12) {
          p.y = height + 12;
          p.x = Math.random() * width;
        }
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;

        const alpha = 0.45 + Math.sin(time * 1.4 + p.phase) * 0.35;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        if (variant === 'smart' && p.r > 2.2) {
          ctx.strokeStyle = 'rgba(118, 220, 229, 0.22)';
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 3.2, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [variant, count]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: -1,
      }}
    />
  );
}
