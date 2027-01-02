import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FLAGSHIP_PROJECTS, type FlagshipProject } from '../data/portfolio';
import { SketchParticles } from './SketchParticles';

gsap.registerPlugin(ScrollTrigger);

const PROJECT = FLAGSHIP_PROJECTS.find((p) => p.id === 'gamified-learning')!;

export function FlagshipLearning({ onOpen }: { onOpen: (p: FlagshipProject) => void }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const arcRef = useRef<SVGCircleElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 821px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(bgRef.current, { scale: 1.1 }, { scale: 1.0, ease: 'power2.out', duration: 0.75 }, 0)
        .fromTo(arcRef.current, { strokeDashoffset: 345 }, { strokeDashoffset: 48, ease: 'none', duration: 0.7 }, 0.08)
        .fromTo(copyRef.current, { x: -40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4 }, 0.14);
    });

    mm.add('(max-width: 820px)', () => {
      gsap.from(copyRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: { trigger: stageRef.current, start: 'top 74%', once: true },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="learning"
      style={{ position: 'relative', backgroundColor: 'var(--evolution-paper)', color: 'var(--ink)', overflow: 'hidden' }}
      aria-label="Featured Series: Architectures of Wonder"
    >
      <div
        ref={stageRef}
        className="mobile-bottom-align"
        style={{
          position: 'relative',
          minHeight: '100svh',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
          paddingBlock: '5.5rem',
        }}
      >
        {/* Cohesive woodblock etched spiraling library atrium around ancient tree */}
        <picture className="scene-picture">
          <source media="(max-width: 768px)" srcSet="/images/ink-learning-library-sm.webp" />
          <img
            ref={bgRef}
            src="/images/ink-learning-library.webp"
            alt="Hand-etched woodblock spiraling library atrium wrapping around an ancient indoor tree on warm mulberry paper"
            style={{ willChange: 'transform' }}
          />
        </picture>

        <SketchParticles variant="graphite" count={18} />

        <div
          className="mobile-scrim-light"
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(95deg, rgba(244, 239, 229, 0.94) 0%, rgba(244, 239, 229, 0.65) 36%, transparent 66%)',
            pointerEvents: 'none',
          }}
        />

        {/* Delicate Scroll-Filling Quest Progress Ring framing the atrium */}
        <svg
          viewBox="0 0 1440 810"
          preserveAspectRatio="xMidYMid slice"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
          aria-hidden="true"
        >
          <g transform="translate(1035, 395)">
            <circle r="110" fill="none" stroke="rgba(215,67,59,0.22)" strokeWidth="2.5" />
            <circle
              ref={arcRef}
              r="110"
              fill="none"
              stroke="#D7433B"
              strokeWidth="4.5"
              strokeDasharray="345 345"
              strokeDashoffset="345"
              strokeLinecap="round"
              transform="rotate(-90)"
            />
          </g>
        </svg>

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div ref={copyRef} style={{ maxWidth: '480px' }}>
            <p
              style={{
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--evolution-crimson)',
                marginBottom: '0.65rem',
              }}
            >
              Featured Series · 04
            </p>
            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 4.3rem)',
                fontWeight: 700,
                lineHeight: 1.02,
                color: '#171717',
              }}
            >
              Architectures of <span className="italic-coral">Wonder</span>
            </h2>
            <p style={{ marginTop: '1.1rem', fontSize: '1.04rem', color: 'var(--ink-soft)' }}>
              {PROJECT.originalDescription}
            </p>
            <p style={{ marginTop: '0.75rem', fontSize: '0.92rem', color: 'var(--ink-muted)' }}>
              Concentric wooden balconies winding skyward beneath an inked dome — a quiet study
              in perspective, light, and imagination.
            </p>
            <div style={{ marginTop: '1.8rem', display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
              <button
                type="button"
                className="ink-link"
                style={{ color: 'var(--evolution-crimson)' }}
                onClick={() => onOpen(PROJECT)}
              >
                Series notes
              </button>
              <a href="#archive" className="ink-link">
                Browse all studies ↓
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
