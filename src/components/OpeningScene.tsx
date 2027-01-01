import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, FastForward } from 'lucide-react';
import { OWNER } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export function OpeningScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const introTlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Crisp, quick opening reveal (under 1.1s total — never traps the visitor)
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(
        bgRef.current,
        { scale: 1.1, opacity: 0.75 },
        { scale: 1.0, opacity: 1, duration: 1.15 },
      )
        .fromTo(
          '.hero-reveal',
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85, stagger: 0.1 },
          '-=0.8',
        );
      introTlRef.current = tl;

      // Scroll-driven camera push forward into the valley
      gsap.to(bgRef.current, {
        yPercent: 14,
        scale: 1.12,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });

      gsap.to(contentRef.current, {
        yPercent: -18,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '80% top',
          scrub: 0.6,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const skipIntro = () => {
    if (introTlRef.current) {
      introTlRef.current.progress(1);
    }
    const target = document.getElementById('about');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="scene opening-hero"
      aria-label="Opening Scene — Nature World"
    >
      <picture>
        <source media="(max-width: 768px)" srcSet="/images/nature-world-hero-sm.webp" />
        <img
          ref={bgRef}
          src="/images/nature-world-hero.webp"
          alt="Sunlit mountain range, emerald forest, mist, waterfall, and winding river representing untouched Nature"
          className="scene-bg"
          fetchPriority="high"
        />
      </picture>

      {/* Atmospheric directional veil for crisp serif contrast without hiding the vista */}
      <div
        className="scene-veil"
        style={{
          background:
            'linear-gradient(108deg, rgba(10, 28, 19, 0.72) 0%, rgba(15, 38, 26, 0.34) 44%, rgba(10, 28, 19, 0.14) 75%, rgba(10, 24, 18, 0.56) 100%), linear-gradient(to bottom, rgba(8, 22, 16, 0.42) 0%, transparent 24%, transparent 66%, rgba(13, 35, 25, 0.96) 100%)',
        }}
      />
      <div className="mist-layer" aria-hidden="true" />

      {/* Subtle architectural arc motif framing the horizon */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: -1,
          opacity: 0.24,
        }}
      >
        <path
          d="M-60 720 Q 420 520, 920 610 T 1520 480"
          fill="none"
          stroke="#DCE6D6"
          strokeWidth="1"
          strokeDasharray="6 10"
        />
        <circle
          cx="116"
          cy="336"
          r="190"
          fill="none"
          stroke="#F2F0E8"
          strokeWidth="0.6"
          opacity="0.35"
        />
      </svg>

      {/* Top spacing spacer for balanced composition */}
      <div className="container" ref={contentRef} style={{ marginTop: 'auto', marginBottom: 'auto' }}>
        <div style={{ maxWidth: '780px' }}>
          <p className="kicker hero-reveal" style={{ color: 'var(--evo-mist)', marginBottom: '1.25rem' }}>
            Chapter 01 · The Nature World
          </p>

          <h1 className="display-title opening-headline hero-reveal">
            Everything begins <span className="display-italic">somewhere.</span>
          </h1>

          <p
            className="scene-lead hero-reveal"
            style={{
              marginTop: '1.5rem',
              color: 'rgba(242, 240, 232, 0.92)',
              textShadow: '0 2px 20px rgba(0, 0, 0, 0.45)',
            }}
          >
            From untouched landscapes to living cities and intelligent networks — a visual
            portfolio by <strong style={{ fontWeight: 500, color: '#fff' }}>{OWNER.name}</strong>{' '}
            exploring how purposeful software evolves from raw ideas into connected systems.
          </p>

          <div
            className="hero-reveal"
            style={{
              marginTop: '2.25rem',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.9rem',
              alignItems: 'center',
            }}
          >
            <a href="#about" className="btn-primary">
              Begin the Journey
              <ArrowDown size={15} />
            </a>
            <button type="button" className="btn-ghost" onClick={skipIntro}>
              <FastForward size={14} />
              Skip Intro
            </button>
          </div>
        </div>
      </div>

      {/* Bottom world progression bar & scroll cue */}
      <div
        className="container hero-reveal"
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: '1.5rem',
          flexWrap: 'wrap',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'clamp(0.75rem, 2vw, 1.5rem)',
            fontSize: '0.72rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'rgba(242, 240, 232, 0.85)',
          }}
        >
          <span style={{ color: 'var(--evo-leaf)', fontWeight: 600 }}>01 Nature</span>
          <span style={{ opacity: 0.45 }}>→</span>
          <a href="#city" style={{ opacity: 0.72 }}>
            02 City
          </a>
          <span style={{ opacity: 0.45 }}>→</span>
          <a href="#smart" style={{ opacity: 0.72 }}>
            03 Smart
          </a>
        </div>

        <a href="#about" className="scroll-indicator" aria-label="Scroll to The Beginning">
          <span>Scroll</span>
          <span className="scroll-line" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
