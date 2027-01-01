import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FLAGSHIP_PROJECTS, type FlagshipProject } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const PROJECT = FLAGSHIP_PROJECTS.find((p) => p.id === 'medical-app')!;

export function FlagshipMedical({ onOpen }: { onOpen: (p: FlagshipProject) => void }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const archRef = useRef<SVGGElement>(null);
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
          end: '+=130%',
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Zoom-out reveal from arched medical window into clean framed pavilion (echoes 00:34–00:38!)
      tl.fromTo(
        archRef.current,
        { scale: 1.24, x: 140, y: 20, transformOrigin: '1040px 420px' },
        { scale: 0.94, x: 120, y: 0, transformOrigin: '1040px 420px', ease: 'power2.out', duration: 0.6 },
        0,
      ).fromTo(
        copyRef.current,
        { x: -45, opacity: 0 },
        { x: 0, opacity: 1, ease: 'power3.out', duration: 0.42 },
        0.22,
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="medical"
      style={{ position: 'relative', backgroundColor: 'var(--paper-warm)', color: 'var(--ink)', overflow: 'hidden' }}
      aria-label="Flagship Project: Medical Application"
    >
      <div
        ref={stageRef}
        style={{
          position: 'relative',
          minHeight: '100svh',
          display: 'flex',
          alignItems: 'center',
          backgroundColor: 'var(--paper-warm)',
          overflow: 'hidden',
        }}
      >
        {/* Botanical crimson-ink corner flourishes + framed architectural pavilion */}
        <svg
          viewBox="0 0 1440 840"
          preserveAspectRatio="xMidYMid slice"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
          aria-hidden="true"
        >
          {/* Decorative corner rosettes (top-right & bottom-left) */}
          <g fill="#8F1D2C" opacity="0.22">
            <circle cx="1390" cy="40" r="115" />
            <circle cx="1290" cy="110" r="46" />
            <circle cx="48" cy="790" r="120" />
            <circle cx="145" cy="730" r="48" />
          </g>
          <g fill="none" stroke="#8F1D2C" strokeWidth="1.6" opacity="0.45">
            <circle cx="1390" cy="40" r="88" strokeDasharray="8 6" />
            <circle cx="48" cy="790" r="92" strokeDasharray="8 6" />
          </g>

          {/* Architectural Telemedicine Pavilion Frame (positioned cleanly right of text!) */}
          <g ref={archRef} transform="translate(120, 0)">
            {/* Outer façade */}
            <rect x="680" y="185" width="520" height="475" fill="#8F1D2C" stroke="#111111" strokeWidth="4" />
            {/* Striped awning */}
            <path d="M650 185 L1230 185 L1210 245 L670 245 Z" fill="#FFFFFF" stroke="#111111" strokeWidth="3.5" />
            {[690, 770, 850, 930, 1010, 1090, 1170].map((sx) => (
              <rect key={sx} x={sx} y="186" width="38" height="58" fill="#8F1D2C" />
            ))}
            {/* Arched centerpiece window showing live ECG heartbeat! */}
            <path
              d="M740 620 V385 C740 295 1140 295 1140 385 V620 Z"
              fill="#FBF6F1"
              stroke="#111111"
              strokeWidth="4"
            />
            <line x1="760" y1="470" x2="1120" y2="470" stroke="rgba(15,138,140,0.25)" strokeWidth="2" />
            <path
              className="ecg-pulse"
              d="M760 470 L835 470 L862 440 L884 508 L912 375 L944 555 L972 445 L996 470 L1120 470"
              fill="none"
              stroke="#0F8A8C"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Clinic Cross Emblem */}
            <g transform="translate(940, 336)">
              <circle r="28" fill="#0F8A8C" stroke="#111111" strokeWidth="3" />
              <rect x="-5" y="-14" width="10" height="28" rx="2" fill="#FFFFFF" />
              <rect x="-14" y="-5" width="28" height="10" rx="2" fill="#FFFFFF" />
            </g>
            {/* Base sill */}
            <rect x="655" y="656" width="570" height="20" fill="#111111" />
          </g>
        </svg>

        <div className="container" style={{ position: 'relative', zIndex: 2, paddingBlock: '5.5rem' }}>
          <div ref={copyRef} style={{ maxWidth: '490px' }}>
            <p
              style={{
                fontSize: '0.74rem',
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#8F1D2C',
                marginBottom: '0.7rem',
              }}
            >
              Featured Work · 02
            </p>
            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(2.6rem, 5vw, 4.4rem)',
                fontWeight: 700,
                fontStyle: 'italic',
                lineHeight: 1.02,
                color: '#8F1D2C',
              }}
            >
              Medical Application
            </h2>
            <p style={{ marginTop: '1.1rem', fontSize: '1.05rem', color: 'var(--ink-soft)' }}>
              {PROJECT.originalDescription}
            </p>
            <p style={{ marginTop: '0.75rem', fontSize: '0.92rem', color: 'var(--ink-muted)' }}>
              Designed around calm workflows that connect ongoing health tracking with direct
              patient–doctor telemedicine communication.
            </p>
            <div style={{ marginTop: '1.8rem', display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
              <button
                type="button"
                className="ink-link"
                style={{ color: '#8F1D2C' }}
                onClick={() => onOpen(PROJECT)}
              >
                Project notes
              </button>
              <a href="#studio" className="ink-link">
                Next project ↓
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
