import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FLAGSHIP_PROJECTS, type FlagshipProject } from '../data/portfolio';
import { SketchParticles } from './SketchParticles';

gsap.registerPlugin(ScrollTrigger);

const PROJECT = FLAGSHIP_PROJECTS.find((p) => p.id === 'medical-app')!;

export function FlagshipMedical({ onOpen }: { onOpen: (p: FlagshipProject) => void }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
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

      tl.fromTo(bgRef.current, { scale: 1.12 }, { scale: 1.0, ease: 'power2.out', duration: 0.7 }, 0).fromTo(
        copyRef.current,
        { x: -40, opacity: 0 },
        { x: 0, opacity: 1, ease: 'power3.out', duration: 0.4 },
        0.14,
      );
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
      id="medical"
      style={{ position: 'relative', backgroundColor: 'var(--evolution-paper)', color: 'var(--ink)', overflow: 'hidden' }}
      aria-label="Featured Series: Botanical Sanctuary"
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
        }}
      >
        <picture className="scene-picture">
          <source media="(max-width: 768px)" srcSet="/images/ink-medical-pavilion-sm.webp" />
          <img
            ref={bgRef}
            src="/images/ink-medical-pavilion.webp"
            alt="Hand-etched woodblock arched timber pavilion over calm teal-reflected water framed by muted vermilion blossoms"
            style={{ willChange: 'transform' }}
          />
        </picture>

        <SketchParticles variant="petals" count={18} />

        {/* Soft open-left paper scrim (feathered smoothly with zero seam) */}
        <div
          className="mobile-scrim-light"
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(95deg, rgba(244, 239, 229, 0.92) 0%, rgba(244, 239, 229, 0.62) 34%, rgba(244, 239, 229, 0.14) 56%, transparent 72%)',
            pointerEvents: 'none',
          }}
        />

        {/* Delicate flowing teal water-ripple brush stroke gliding gently across the lower pond */}
        <svg
          viewBox="0 0 1440 840"
          preserveAspectRatio="xMidYMid slice"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
          aria-hidden="true"
        >
          <path
            d="M780 732 Q940 722 1080 734 T1380 728"
            fill="none"
            stroke="rgba(44, 135, 144, 0.3)"
            strokeWidth="1.5"
          />
          <path
            className="ecg-pulse"
            d="M780 732 Q880 720 980 734 T1180 728 T1380 734"
            fill="none"
            stroke="#2C8790"
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity="0.88"
          />
        </svg>

        <div className="container" style={{ position: 'relative', zIndex: 2, paddingBlock: '5.5rem' }}>
          <div ref={copyRef} style={{ maxWidth: '470px' }}>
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
              Featured Series · 02
            </p>
            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(2.6rem, 5vw, 4.4rem)',
                fontWeight: 700,
                fontStyle: 'italic',
                lineHeight: 1.02,
                color: 'var(--evolution-crimson)',
              }}
            >
              Botanical &amp; Structure
            </h2>
            <p style={{ marginTop: '1.1rem', fontSize: '1.05rem', color: 'var(--ink-soft)' }}>
              {PROJECT.originalDescription}
            </p>
            <p style={{ marginTop: '0.75rem', fontSize: '0.92rem', color: 'var(--ink-muted)' }}>
              Built from light HB pencil guides, patient cross-hatching, and delicate ink
              blossoms on textured cream paper.
            </p>
            <div style={{ marginTop: '1.8rem', display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
              <button
                type="button"
                className="ink-link"
                style={{ color: 'var(--evolution-smart-teal)' }}
                onClick={() => onOpen(PROJECT)}
              >
                Series notes
              </button>
              <a href="#studio" className="ink-link">
                Next series ↓
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
