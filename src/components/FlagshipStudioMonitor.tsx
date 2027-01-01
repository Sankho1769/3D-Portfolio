import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';
import { ARCHIVE_PROJECTS, type ArchiveProject } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const AI_PROJECT = ARCHIVE_PROJECTS.find((p) => p.id === 'ai-analytics')!;

/**
 * Directly inspired by video 00:40–00:54:
 *   Row of ink-drawn monitors against a sketched city skyline →
 *   scroll ZOOMS straight INTO the center monitor where a simulated cursor
 *   clicks "Approve" → "Approved ✓" and a live chart animates up!
 */
export function FlagshipStudioMonitor({ onOpenArchive }: { onOpenArchive: (p: ArchiveProject) => void }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const deskRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const [approved, setApproved] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 821px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: '+=155%',
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Zoom INTO the center monitor, keeping clear gap below header copy
      tl.fromTo(
        deskRef.current,
        { scale: 0.88, y: 24 },
        { scale: 1.06, y: 8, ease: 'power2.inOut', duration: 0.45 },
        0,
      )
        .fromTo(
          cursorRef.current,
          { x: 110, y: 80, opacity: 0 },
          { x: 0, y: 0, opacity: 1, ease: 'power2.out', duration: 0.25 },
          0.32,
        )
        .to(
          deskRef.current,
          {
            scale: 0.94,
            y: 16,
            duration: 0.28,
            onStart: () => setApproved(true),
            onReverseComplete: () => setApproved(false),
          },
          0.62,
        );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="studio"
      style={{ position: 'relative', backgroundColor: 'var(--paper-sky)', color: 'var(--ink)', overflow: 'hidden' }}
      aria-label="Interactive Studio Showcase: AI Analytics Dashboard"
    >
      <div
        ref={stageRef}
        style={{
          position: 'relative',
          minHeight: '100svh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          paddingBlock: '5.5rem',
          backgroundColor: 'var(--paper-sky)',
          overflow: 'hidden',
        }}
      >
        {/* Faint cool-blue ink city skyline backdrop */}
        <svg
          viewBox="0 0 1440 840"
          preserveAspectRatio="xMidYMax slice"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', opacity: 0.45 }}
          aria-hidden="true"
        >
          {[
            { x: 30, y: 340, w: 90, h: 500 },
            { x: 140, y: 260, w: 120, h: 580 },
            { x: 280, y: 310, w: 85, h: 530 },
            { x: 390, y: 200, w: 140, h: 640 },
            { x: 560, y: 280, w: 110, h: 560 },
            { x: 700, y: 170, w: 130, h: 670 },
            { x: 860, y: 240, w: 105, h: 600 },
            { x: 990, y: 300, w: 125, h: 540 },
            { x: 1140, y: 215, w: 140, h: 625 },
            { x: 1310, y: 340, w: 110, h: 500 },
          ].map((b, i) => (
            <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} fill={i % 2 === 0 ? '#D4E4ED' : '#C2D6E2'} stroke="#7C98A9" strokeWidth="1.5" />
          ))}
        </svg>

        <div className="container" style={{ position: 'relative', zIndex: 2, textAlign: 'center', marginBottom: '3.75rem' }}>
          <h2
            className="font-display"
            style={{ fontSize: 'clamp(2.3rem, 4.8vw, 4rem)', fontWeight: 700, color: '#111111' }}
          >
            AI Analytics <span style={{ fontStyle: 'italic', color: 'var(--cobalt)' }}>Studio</span>
          </h2>
          <p style={{ marginTop: '0.5rem', color: 'var(--ink-muted)', maxWidth: '52ch', marginInline: 'auto' }}>
            {AI_PROJECT.description}
          </p>
        </div>

        {/* Zooming Desk & Interactive Center Monitor */}
        <div
          ref={deskRef}
          style={{
            position: 'relative',
            zIndex: 2,
            width: 'min(92vw, 660px)',
            marginInline: 'auto',
          }}
        >
          {/* Ink Monitor Bezel */}
          <div
            style={{
              background: '#111722',
              color: '#F4F8FB',
              border: '4px solid #111111',
              borderRadius: '14px',
              padding: '1.25rem',
              boxShadow: '12px 12px 0 #111111',
              position: 'relative',
            }}
          >
            {/* Top window bar */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '1px solid rgba(255,255,255,0.12)',
                paddingBottom: '0.7rem',
                marginBottom: '1rem',
                fontSize: '0.78rem',
              }}
            >
              <span style={{ fontWeight: 700, letterSpacing: '0.06em' }}>REAL-TIME PIPELINE</span>
              <span style={{ color: '#60A5FA' }}>D3.js · WebGL · Python</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '1rem', alignItems: 'center' }}>
              {/* Live SVG Chart */}
              <div style={{ background: 'rgba(255,255,255,0.04)', padding: '0.9rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.08)' }}>
                <p style={{ fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#93C5FD', marginBottom: '0.5rem' }}>
                  Model Inference Trend
                </p>
                <svg viewBox="0 0 240 90" style={{ width: '100%', height: 'auto' }} aria-hidden="true">
                  <path d="M0 78 L45 64 L85 68 L130 42 L175 46 L235 16" fill="none" stroke="#3B82F6" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="235" cy="16" r="5" fill="#60A5FA" />
                </svg>
              </div>

              {/* Interactive Action Card (toggles Approve → Approved on scroll or click!) */}
              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '0.9rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', position: 'relative' }}>
                <p style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.68)', marginBottom: '0.35rem' }}>
                  E-Commerce Replatform
                </p>
                <p style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.8rem' }}>
                  Microservices Route
                </p>
                <button
                  type="button"
                  onClick={() => setApproved((v) => !v)}
                  style={{
                    width: '100%',
                    padding: '0.55rem 0.9rem',
                    borderRadius: '6px',
                    fontWeight: 700,
                    fontSize: '0.82rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.4rem',
                    background: approved ? '#22C55E' : '#1F6FEB',
                    color: '#FFFFFF',
                    transition: 'background 0.25s ease',
                  }}
                >
                  {approved ? (
                    <>
                      Approved <Check size={15} />
                    </>
                  ) : (
                    'Approve'
                  )}
                </button>

                {/* Simulated Pointer Cursor */}
                <div
                  ref={cursorRef}
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    right: '14px',
                    bottom: '6px',
                    width: '22px',
                    height: '22px',
                    pointerEvents: 'none',
                  }}
                >
                  <svg viewBox="0 0 24 24" fill="#FFFFFF" stroke="#111111" strokeWidth="1.8">
                    <path d="M5 3l14 9-6 1.5L10 20z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          {/* Monitor Stand */}
          <div style={{ width: '96px', height: '24px', background: '#111111', margin: '0 auto' }} />
          <div style={{ width: '210px', height: '10px', background: '#111111', margin: '0 auto', borderRadius: '4px' }} />
        </div>

        <div style={{ position: 'relative', zIndex: 2, marginTop: '2.2rem', display: 'flex', gap: '1.5rem' }}>
          <button
            type="button"
            className="ink-link"
            style={{ color: 'var(--cobalt)' }}
            onClick={() => onOpenArchive(AI_PROJECT)}
          >
            Project notes
          </button>
          <a href="#learning" className="ink-link">
            Next project ↓
          </a>
        </div>
      </div>
    </section>
  );
}
