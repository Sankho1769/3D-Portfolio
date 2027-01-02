import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FLAGSHIP_PROJECTS, type FlagshipProject } from '../data/portfolio';
import { SketchParticles } from './SketchParticles';

gsap.registerPlugin(ScrollTrigger);

const PROJECT = FLAGSHIP_PROJECTS.find((p) => p.id === 'women-safety')!;

export function FlagshipSafety({ onOpen }: { onOpen: (p: FlagshipProject) => void }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const radarRef = useRef<SVGGElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 821px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: '+=115%',
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(bgRef.current, { scale: 1.1 }, { scale: 1.0, ease: 'power2.out', duration: 0.7 }, 0)
        .fromTo(
          radarRef.current,
          { scale: 0.65, opacity: 0.4, transformOrigin: '1090px 365px' },
          { scale: 1.05, opacity: 1, transformOrigin: '1090px 365px', ease: 'power2.out', duration: 0.55 },
          0.1,
        )
        .fromTo(titleRef.current, { x: -45, opacity: 0 }, { x: 0, opacity: 1, ease: 'power3.out', duration: 0.4 }, 0.14);
    });

    mm.add('(max-width: 820px)', () => {
      gsap.from(titleRef.current, {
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
      id="work"
      data-theme="dark"
      style={{ position: 'relative', backgroundColor: '#141313', color: '#F4EFE5', overflow: 'hidden' }}
      aria-label="Featured Series: Nocturne Studies"
    >
      <div
        ref={stageRef}
        className="mobile-bottom-align"
        style={{
          position: 'relative',
          minHeight: '100svh',
          display: 'flex',
          alignItems: 'center',
          backgroundColor: '#141313',
          overflow: 'hidden',
        }}
      >
        {/* Cohesive dark charcoal woodblock noir etching with magenta beacon glow */}
        <picture className="scene-picture">
          <source media="(max-width: 768px)" srcSet="/images/ink-safety-night-sm.webp" />
          <img
            ref={bgRef}
            src="/images/ink-safety-night.webp"
            alt="Dark charcoal woodblock night etching of a riverside walkway and arched bridge illuminated with magenta safety beacons"
            style={{ willChange: 'transform' }}
          />
        </picture>

        <SketchParticles variant="embers" count={22} />

        <div
          className="mobile-scrim-dark"
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(95deg, rgba(20, 19, 19, 0.9) 0%, rgba(20, 19, 19, 0.58) 38%, transparent 72%)',
            pointerEvents: 'none',
          }}
        />

        {/* Delicate Pulsing SOS Radar Beacon above the bridge */}
        <svg
          viewBox="0 0 1440 810"
          preserveAspectRatio="xMidYMid slice"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
          aria-hidden="true"
        >
          <g ref={radarRef}>
            <circle cx="1090" cy="365" r="78" fill="none" stroke="#E62E6B" strokeWidth="2.5" className="radar-ping" />
            <circle cx="1090" cy="365" r="78" fill="none" stroke="#F4EFE5" strokeWidth="1.5" className="radar-ping-2" />
            <circle cx="1090" cy="365" r="34" fill="rgba(20,19,19,0.84)" stroke="#E62E6B" strokeWidth="2.5" />
            <text
              x="1090"
              y="369"
              textAnchor="middle"
              fill="#F4EFE5"
              fontSize="11"
              fontWeight="700"
              letterSpacing="1.6"
              fontFamily="Inter, sans-serif"
            >
              NO. 01
            </text>
          </g>
        </svg>

        <div className="container" style={{ position: 'relative', zIndex: 2, paddingBlock: '5.5rem' }}>
          <div ref={titleRef} style={{ maxWidth: '520px' }}>
            <p
              style={{
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#F48FB1',
                marginBottom: '0.75rem',
              }}
            >
              Featured Series · 01
            </p>
            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(2.8rem, 6vw, 5rem)',
                fontWeight: 700,
                fontStyle: 'italic',
                lineHeight: 0.98,
                color: '#F4EFE5',
                letterSpacing: '-0.02em',
              }}
            >
              Nocturne <span style={{ color: '#E62E6B' }}>Charcoal</span>
            </h2>
            <p style={{ marginTop: '1.25rem', fontSize: '1.05rem', color: 'rgba(244, 239, 229, 0.9)', maxWidth: '40ch' }}>
              {PROJECT.originalDescription}
            </p>
            <p style={{ marginTop: '0.7rem', fontSize: '0.92rem', color: 'rgba(244, 239, 229, 0.68)', maxWidth: '40ch' }}>
              Layered charcoal shading lifted with fine white contour lines and a single warm
              beacon along the water&apos;s edge.
            </p>
            <div style={{ marginTop: '2rem', display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
              <button
                type="button"
                className="ink-link"
                style={{ color: '#FFFFFF', borderColor: '#E62E6B' }}
                onClick={() => onOpen(PROJECT)}
              >
                Series notes
              </button>
              <a href="#medical" className="ink-link" style={{ color: 'rgba(244,239,229,0.72)' }}>
                Next series ↓
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
