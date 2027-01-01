import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Copy, Trash2, X } from 'lucide-react';
import { OWNER } from '../data/portfolio';
import { InkSailboat, InkSeaForeground, InkSunRipples } from './InkArtPrimitives';

gsap.registerPlugin(ScrollTrigger);

/**
 * Exact visual echo of video 01:50:
 *   Pulls calmly back out to the opening ink sea, charcoal mountains,
 *   giant coral sun, gliding sailboat, and bold "Get in touch."!
 */
export function SeaContactFinale() {
  const sectionRef = useRef<HTMLElement>(null);
  const boatRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const [showBin, setShowBin] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        boatRef.current,
        { x: -120 },
        {
          x: 80,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: 0.8,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(OWNER.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${OWNER.email}`;
    }
  };

  useEffect(() => {
    if (!showBin) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowBin(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showBin]);

  return (
    <section
      id="contact"
      ref={sectionRef}
      style={{
        position: 'relative',
        minHeight: '100svh',
        backgroundColor: 'var(--paper)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
      aria-labelledby="contact-heading"
    >
      <svg
        viewBox="0 0 1440 840"
        preserveAspectRatio="xMidYMax slice"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
        aria-hidden="true"
      >
        <circle cx="720" cy="602" r="142" fill="#E84C3D" />
        <rect x="572" y="552" width="296" height="4" fill="#F7F5F0" opacity="0.52" />
        <rect x="578" y="572" width="284" height="5" fill="#F7F5F0" opacity="0.65" />
        <rect x="560" y="598" width="320" height="160" fill="#F7F5F0" />
        <InkSunRipples cx={720} yStart={612} width={310} />

        {/* Calm parting charcoal mountains */}
        <path d="M-40 600 L120 432 L250 492 L365 390 L495 510 L600 598 Z" fill="#C9C7C1" stroke="#1A1A1C" strokeWidth="2.4" />
        <path d="M845 598 L965 495 L1100 375 L1245 470 L1375 415 L1490 520 L1490 598 Z" fill="#C9C7C1" stroke="#1A1A1C" strokeWidth="2.4" />

        {/* Birds returning at dusk */}
        <g fill="none" stroke="#141414" strokeWidth="2" strokeLinecap="round">
          <path className="wing-flap" d="M980 420 Q987 412 994 420 Q1001 412 1008 420" />
          <path className="wing-flap-slow" d="M1018 440 Q1024 434 1030 440 Q1036 434 1042 440" />
          <path className="wing-flap" d="M950 444 Q955 439 960 444 Q965 439 970 444" />
        </g>

        <line x1="0" y1="598" x2="1440" y2="598" stroke="#141414" strokeWidth="2.2" />
        <InkSeaForeground />
      </svg>

      {/* Sailboat drifting right-of-center just like 01:50 */}
      <div
        ref={boatRef}
        style={{
          position: 'absolute',
          right: 'clamp(8%, 18vw, 24%)',
          bottom: 'clamp(44px, 8vh, 80px)',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      >
        <InkSailboat />
      </div>

      {/* Centered "Get in touch." typography */}
      <div
        style={{
          position: 'relative',
          zIndex: 3,
          textAlign: 'center',
          paddingTop: 'clamp(6rem, 15vh, 10rem)',
          paddingInline: 'var(--gutter)',
        }}
      >
        <h2
          id="contact-heading"
          className="font-display"
          style={{
            fontSize: 'clamp(2.8rem, 6.8vw, 5.2rem)',
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
          }}
        >
          Get in <span className="italic-coral">touch.</span>
        </h2>

        <div style={{ marginTop: '1.1rem', display: 'inline-flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <a
            href={`mailto:${OWNER.email}`}
            style={{
              fontSize: 'clamp(1.05rem, 1.8vw, 1.38rem)',
              fontWeight: 500,
              borderBottom: '2px solid #111111',
              paddingBottom: '2px',
            }}
          >
            {OWNER.email}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            aria-label="Copy email address"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.3rem',
              fontSize: '0.74rem',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              padding: '0.32rem 0.65rem',
              border: '1.8px solid #111',
              background: copied ? '#E84C3D' : '#FFFFFF',
              color: copied ? '#FFFFFF' : '#111111',
            }}
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>

        <div
          style={{
            marginTop: '1.75rem',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '1.6rem',
            fontSize: '0.92rem',
            fontWeight: 600,
          }}
        >
          <a href={OWNER.githubUrl} target="_blank" rel="noreferrer" className="ink-link">
            GitHub
          </a>
          <a href={OWNER.repoUrl} target="_blank" rel="noreferrer" className="ink-link">
            Source Repo
          </a>
          <a href={OWNER.legacyRoomUrl} className="ink-link" style={{ color: 'var(--coral)' }}>
            Original 3D Room ↗
          </a>
          <button
            type="button"
            onClick={() => setShowBin(true)}
            className="ink-link"
          >
            <Trash2 size={13} />
            Negativity Bin
          </button>
        </div>
      </div>

      <footer
        style={{
          position: 'relative',
          zIndex: 4,
          textAlign: 'center',
          padding: '1rem',
          fontSize: '0.76rem',
          color: '#F7F5F0',
          opacity: 0.85,
        }}
      >
        © {new Date().getFullYear()} {OWNER.name} ({OWNER.handle})
      </footer>

      {showBin && (
        <div
          className="ink-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowBin(false);
          }}
        >
          <div className="ink-modal" style={{ maxWidth: '460px', textAlign: 'center' }}>
            <button
              type="button"
              onClick={() => setShowBin(false)}
              aria-label="Close modal"
              style={{ position: 'absolute', top: '1rem', right: '1rem', padding: '0.35rem' }}
            >
              <X size={20} />
            </button>
            <Trash2 size={32} color="#E84C3D" style={{ margin: '0 auto 0.85rem' }} />
            <h3 className="font-display" style={{ fontSize: '1.9rem', marginBottom: '0.65rem' }}>
              The Negativity Bin
            </h3>
            <p style={{ color: 'var(--ink-soft)', lineHeight: 1.65 }}>
              Here lies Impostor Syndrome, countless syntax errors, procrastination, and rejections.
              <br />
              <br />
              Carried over from the original 3D Portfolio Room — they stay securely in this bin so
              we can focus on building great things.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
