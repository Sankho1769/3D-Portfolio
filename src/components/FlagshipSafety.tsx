import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FLAGSHIP_PROJECTS, type FlagshipProject } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const PROJECT = FLAGSHIP_PROJECTS.find((p) => p.id === 'women-safety')!;

export function FlagshipSafety({ onOpen }: { onOpen: (p: FlagshipProject) => void }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const slashRef = useRef<SVGPathElement>(null);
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
          end: '+=120%',
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        slashRef.current,
        { xPercent: 55, opacity: 0.4 },
        { xPercent: 0, opacity: 1, ease: 'power2.out', duration: 0.55 },
        0,
      )
        .fromTo(
          radarRef.current,
          { scale: 0.6, opacity: 0.3, transformOrigin: '1040px 410px' },
          { scale: 1.08, opacity: 1, transformOrigin: '1040px 410px', ease: 'power2.out', duration: 0.6 },
          0.1,
        )
        .fromTo(
          titleRef.current,
          { x: -60, opacity: 0 },
          { x: 0, opacity: 1, ease: 'power3.out', duration: 0.45 },
          0.15,
        );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="work"
      data-theme="dark"
      style={{ position: 'relative', backgroundColor: '#111113', color: '#F8F8F8', overflow: 'hidden' }}
      aria-label="Flagship Project: Women Safety App"
    >
      <div
        ref={stageRef}
        style={{
          position: 'relative',
          minHeight: '100svh',
          display: 'flex',
          alignItems: 'center',
          backgroundColor: '#111113',
          overflow: 'hidden',
        }}
      >
        {/* Dynamic diagonal magenta ink tear wave & SOS pulse trail (homage to 00:22–00:27!) */}
        <svg
          viewBox="0 0 1440 840"
          preserveAspectRatio="xMidYMid slice"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
          aria-hidden="true"
        >
          <path
            ref={slashRef}
            d="M1140 0 L1085 65 L1120 145 L1035 235 L1090 325 L980 420 L1040 520 L915 620 L980 735 L860 840 L1440 840 L1440 0 Z"
            fill="#FF1F8F"
            opacity="0.92"
          />
          {/* High-contrast inner white ink scratch line */}
          <path
            d="M1140 0 L1085 65 L1120 145 L1035 235 L1090 325 L980 420 L1040 520 L915 620 L980 735 L860 840"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="5"
            strokeLinejoin="round"
            opacity="0.9"
          />
          {/* Pulsing SOS Radar Pin */}
          <g ref={radarRef}>
            <circle cx="1040" cy="410" r="105" fill="none" stroke="#FFFFFF" strokeWidth="3" className="radar-ping" />
            <circle cx="1040" cy="410" r="105" fill="none" stroke="#111113" strokeWidth="3" className="radar-ping-2" />
            <circle cx="1040" cy="410" r="56" fill="#111113" stroke="#FFFFFF" strokeWidth="4" />
            <path
              d="M1040 374 L1068 386 V412 C1068 430 1054 443 1040 448 C1026 443 1012 430 1012 412 V386 Z"
              fill="#FF1F8F"
              stroke="#FFFFFF"
              strokeWidth="3"
            />
            <text
              x="1040"
              y="416"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="14"
              fontWeight="800"
              letterSpacing="1.5"
              fontFamily="Inter, sans-serif"
            >
              SOS
            </text>
          </g>
        </svg>

        <div className="container" style={{ position: 'relative', zIndex: 2, paddingBlock: '5.5rem' }}>
          <div ref={titleRef} style={{ maxWidth: '580px' }}>
            <p
              style={{
                fontSize: '0.74rem',
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#FF70B8',
                marginBottom: '0.75rem',
              }}
            >
              Featured Work · 01
            </p>
            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(2.8rem, 6.2vw, 5.2rem)',
                fontWeight: 800,
                fontStyle: 'italic',
                lineHeight: 0.98,
                color: '#FF1F8F',
                textTransform: 'uppercase',
                letterSpacing: '-0.02em',
                transform: 'rotate(-2deg)',
                transformOrigin: 'left',
              }}
            >
              Women Safety App
            </h2>
            <div
              style={{
                marginTop: '1.6rem',
                display: 'inline-block',
                background: '#FFFFFF',
                color: '#111113',
                padding: '0.9rem 1.25rem',
                border: '2px solid #FFFFFF',
                boxShadow: '6px 6px 0 #FF1F8F',
                transform: 'rotate(-1deg)',
                maxWidth: '410px',
              }}
            >
              <p style={{ fontSize: '0.98rem', fontWeight: 600, lineHeight: 1.45 }}>
                {PROJECT.originalDescription}
              </p>
            </div>
            <div style={{ marginTop: '2rem', display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
              <button
                type="button"
                className="ink-link"
                style={{ color: '#FFFFFF', borderColor: '#FF1F8F' }}
                onClick={() => onOpen(PROJECT)}
              >
                Project notes
              </button>
              <a href="#medical" className="ink-link" style={{ color: 'rgba(255,255,255,0.72)' }}>
                Next project ↓
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
