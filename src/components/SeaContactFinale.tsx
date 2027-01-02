import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Copy, Trash2, X } from 'lucide-react';
import { OWNER } from '../data/portfolio';
import { SketchParticles } from './SketchParticles';

gsap.registerPlugin(ScrollTrigger);

export function SeaContactFinale() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const [copied, setCopied] = useState(false);
  const [showBin, setShowBin] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgRef.current,
        { scale: 1.12 },
        {
          scale: 1.0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: 0.7,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!showBin) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowBin(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showBin]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(OWNER.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${OWNER.email}`;
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      style={{
        position: 'relative',
        minHeight: '100svh',
        backgroundColor: 'var(--evolution-paper)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
      aria-labelledby="contact-heading"
    >
      {/* Calm pull-back to the exact uploaded Nature Ink Hero! */}
      <picture className="scene-picture">
        <source media="(max-width: 768px)" srcSet="/images/ink-nature-hero-sm.webp" />
        <img
          ref={bgRef}
          src="/images/ink-nature-hero.webp"
          className="hero-mobile-img"
          alt="Serene woodblock mountains, sailboat, waterfall, and vermilion sun at dusk"
          style={{ willChange: 'transform' }}
        />
      </picture>

      <SketchParticles variant="petals" count={16} />

      {/* Soft paper scrim keeping centered contact call-to-action razor crisp */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 64% 48% at 50% 34%, rgba(244, 239, 229, 0.9) 0%, rgba(244, 239, 229, 0.62) 60%, rgba(244, 239, 229, 0.25) 100%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 3,
          textAlign: 'center',
          paddingTop: 'clamp(7rem, 18vh, 11rem)',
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

        <p
          style={{
            marginTop: '0.9rem',
            fontSize: '1.05rem',
            color: 'var(--ink-soft)',
            maxWidth: '48ch',
            marginInline: 'auto',
          }}
        >
          Open for custom pencil &amp; charcoal portraits, architectural sketches, original sheets,
          and creative commissions.
        </p>

        <div style={{ marginTop: '1.3rem', display: 'inline-flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <a
            href={`mailto:${OWNER.email}`}
            style={{
              fontSize: 'clamp(1.05rem, 1.8vw, 1.38rem)',
              fontWeight: 600,
              borderBottom: '2px solid #171717',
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
              border: '1.8px solid #171717',
              background: copied ? '#D7433B' : '#F4EFE5',
              color: copied ? '#FFFFFF' : '#171717',
            }}
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>

        <div
          style={{
            marginTop: '1.8rem',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '1.6rem',
            fontSize: '0.92rem',
            fontWeight: 700,
          }}
        >
          <a href="#work" className="ink-link">Gallery</a>
          <a href="#awards" className="ink-link">Journey</a>
          <a href={OWNER.legacyRoomUrl} className="ink-link" style={{ color: 'var(--evolution-crimson)' }}>
            3D Gallery Room ↗
          </a>
          <button type="button" onClick={() => setShowBin(true)} className="ink-link">
            <Trash2 size={13} /> Studio Margin
          </button>
        </div>
      </div>

      <footer
        style={{
          position: 'relative',
          zIndex: 4,
          textAlign: 'center',
          padding: '0.85rem 1rem',
          fontSize: '0.76rem',
          fontWeight: 600,
          color: '#171717',
          background: 'rgba(244, 239, 229, 0.8)',
        }}
      >
        © {new Date().getFullYear()} {OWNER.name} · Sketch Artist · {OWNER.tagline}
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
            <Trash2 size={32} color="#D7433B" style={{ margin: '0 auto 0.85rem' }} />
            <h3 className="font-display" style={{ fontSize: '1.9rem', marginBottom: '0.65rem' }}>
              The Sketchbook Margin
            </h3>
            <p style={{ color: 'var(--ink-soft)', lineHeight: 1.65 }}>
              Here live broken pencil leads, smudged graphite, half-erased drafts, and creative doubts.
              <br />
              <br />
              Set aside safely so the next blank sheet stays open and fearless.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
