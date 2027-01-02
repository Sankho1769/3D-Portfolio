import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';
import { ARCHIVE_PROJECTS, type ArchiveProject } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const FEATURED_STUDY = ARCHIVE_PROJECTS.find((p) => p.id === 'atelier-curve')!;

/**
 * Interactive Sketchbook & Edition Preview Desk:
 *   Scroll zooms into the framed canvas where a simulated cursor
 *   toggles "Approve Study" → "Framed Edition ✓"!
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
      aria-label="Interactive Sketchbook Desk"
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
        {/* Cohesive woodblock etched skyline backdrop (zero flat SVG clutter!) */}
        <picture className="scene-picture">
          <source media="(max-width: 768px)" srcSet="/images/ink-studio-backdrop-sm.webp" />
          <img
            src="/images/ink-studio-backdrop.webp"
            alt=""
            aria-hidden="true"
            style={{ opacity: 0.78 }}
          />
        </picture>

        <div className="container" style={{ position: 'relative', zIndex: 2, textAlign: 'center', marginBottom: '2.75rem' }}>
          <h2
            className="font-display"
            style={{ fontSize: 'clamp(2.3rem, 4.8vw, 4rem)', fontWeight: 700, color: '#171717' }}
          >
            The Sketchbook <span style={{ fontStyle: 'italic', color: 'var(--evolution-smart-teal)' }}>Desk</span>
          </h2>
          <p
            style={{
              marginTop: '0.6rem',
              color: 'var(--ink-soft)',
              maxWidth: '52ch',
              marginInline: 'auto',
              background: 'rgba(244, 239, 229, 0.85)',
              padding: '0.3rem 0.9rem',
              display: 'inline-block',
            }}
          >
            {FEATURED_STUDY.description}
          </p>
        </div>

        {/* Zooming Framed Canvas & Edition Preview */}
        <div
          ref={deskRef}
          className="gentle-drift"
          style={{
            position: 'relative',
            zIndex: 2,
            width: 'min(92vw, 660px)',
            marginInline: 'auto',
          }}
        >
          {/* Woodblock Studio Frame */}
          <div
            style={{
              background: '#171717',
              color: '#F4EFE5',
              border: '4px solid #171717',
              borderRadius: '10px',
              padding: '1.25rem',
              boxShadow: '12px 12px 0 #171717',
              position: 'relative',
            }}
          >
            {/* Top window bar */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '1px solid rgba(244,239,229,0.16)',
                paddingBottom: '0.7rem',
                marginBottom: '1rem',
                fontSize: '0.76rem',
              }}
            >
              <span style={{ fontWeight: 700, letterSpacing: '0.1em' }}>SKETCHBOOK SHEET</span>
              <span style={{ color: '#E9B2A9' }}>2B Graphite · Fine Liner</span>
            </div>

            <div className="studio-inner-grid">
              {/* Minimalist Contour Sketch Preview */}
              <div style={{ background: '#F4EFE5', color: '#171717', padding: '0.9rem', borderRadius: '4px', border: '1.5px solid #171717' }}>
                <p style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: '#77746E', marginBottom: '0.45rem' }}>
                  Horizon Contour Study
                </p>
                <svg viewBox="0 0 240 90" style={{ width: '100%', height: 'auto' }} aria-hidden="true">
                  <circle cx="182" cy="30" r="18" fill="#D7433B" opacity="0.9" />
                  <path d="M0 78 L46 48 L88 64 L132 32 L176 54 L240 40" fill="none" stroke="#171717" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M0 84 H240" stroke="#2C8790" strokeWidth="2" opacity="0.7" />
                </svg>
              </div>

              {/* Interactive Edition Approval Card */}
              <div style={{ background: 'rgba(244,239,229,0.06)', padding: '0.9rem', borderRadius: '4px', border: '1px solid rgba(244,239,229,0.16)', position: 'relative' }}>
                <p style={{ fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#E9B2A9', marginBottom: '0.35rem' }}>
                  Original Sheet
                </p>
                <p style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.8rem' }}>
                  Signed Final Sketch
                </p>
                <button
                  type="button"
                  onClick={() => setApproved((v) => !v)}
                  style={{
                    width: '100%',
                    padding: '0.55rem 0.9rem',
                    borderRadius: '4px',
                    fontWeight: 700,
                    fontSize: '0.82rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.4rem',
                    background: approved ? '#2C8790' : '#D7433B',
                    color: '#FFFFFF',
                    transition: 'background 0.25s ease',
                  }}
                >
                  {approved ? (
                    <>
                      Ready to Frame <Check size={15} />
                    </>
                  ) : (
                    'Approve Sketch'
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
          {/* Easel / Frame Stand */}
          <div style={{ width: '96px', height: '24px', background: '#171717', margin: '0 auto' }} />
          <div style={{ width: '210px', height: '10px', background: '#171717', margin: '0 auto', borderRadius: '4px' }} />
        </div>

        <div style={{ position: 'relative', zIndex: 2, marginTop: '2.2rem', display: 'flex', gap: '1.5rem' }}>
          <button
            type="button"
            className="ink-link"
            style={{ color: 'var(--evolution-smart-teal)' }}
            onClick={() => onOpenArchive(FEATURED_STUDY)}
          >
            Study notes
          </button>
          <a href="#learning" className="ink-link">
            Next series ↓
          </a>
        </div>
      </div>
    </section>
  );
}
