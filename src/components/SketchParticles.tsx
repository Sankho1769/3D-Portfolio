import { useEffect, useRef } from 'react';

interface SketchParticlesProps {
  variant?: 'petals' | 'graphite' | 'embers';
  count?: number;
}

/**
 * Lightweight DPR-aware floating atmospheric particles:
 * - petals: delicate muted vermilion petals & ivory specks
 * - graphite: subtle drifting pencil/dust motes
 * - embers: soft glowing crimson/magenta sparks for night/summit scenes
 * Automatically scales count down on small screens & pauses on reduced-motion.
 */
export function SketchParticles({ variant = 'petals', count = 20 }: SketchParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const isSmall = window.innerWidth < 768;
    const actualCount = isSmall ? Math.max(8, Math.floor(count * 0.5)) : count;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const items = Array.from({ length: actualCount }, (_, i) => ({
      x: Math.random() * (w || 1000),
      y: Math.random() * (h || 700),
      size: variant === 'petals' ? 3 + Math.random() * 4.5 : 1.2 + Math.random() * 2.4,
      vx: variant === 'petals' ? 0.35 + Math.random() * 0.45 : (Math.random() - 0.5) * 0.28,
      vy: variant === 'embers' ? -0.35 - Math.random() * 0.48 : 0.25 + Math.random() * 0.42,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.025,
      phase: Math.random() * Math.PI * 2,
      alt: i % 3 === 0,
    }));

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const time = t * 0.001;

      for (const p of items) {
        p.x += p.vx + Math.sin(time * 0.9 + p.phase) * 0.32;
        p.y += p.vy;
        p.rot += p.vrot;

        if (p.y > h + 16) {
          p.y = -14;
          p.x = Math.random() * w;
        }
        if (p.y < -16) {
          p.y = h + 14;
          p.x = Math.random() * w;
        }
        if (p.x > w + 16) p.x = -14;
        if (p.x < -16) p.x = w + 14;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);

        if (variant === 'petals') {
          ctx.globalAlpha = p.alt ? 0.35 : 0.58;
          ctx.fillStyle = p.alt ? '#E9B2A9' : '#D7433B';
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.48, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (variant === 'embers') {
          ctx.globalAlpha = 0.4 + Math.sin(time * 2 + p.phase) * 0.28;
          ctx.fillStyle = p.alt ? '#F4EFE5' : '#E62E6B';
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.globalAlpha = 0.28 + Math.sin(time * 1.4 + p.phase) * 0.16;
          ctx.fillStyle = p.alt ? '#2C8790' : '#171717';
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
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
        zIndex: 1,
      }}
    />
  );
}
