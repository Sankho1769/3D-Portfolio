import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, FastForward } from 'lucide-react';
import { OWNER } from '../data/portfolio';
import { AmbientCanvas } from './AmbientCanvas';

gsap.registerPlugin(ScrollTrigger);

export function OpeningScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const sunRef = useRef<HTMLDivElement>(null);
  const birdsRef = useRef<SVGGElement>(null);
  const birdsFarRef = useRef<SVGGElement>(null);
  const introTlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Crisp cinematic opening entrance
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(
        bgRef.current,
        { scale: 1.16, opacity: 0.7 },
        { scale: 1.03, opacity: 1, duration: 1.25 },
      )
        .fromTo(
          sunRef.current,
          { scale: 0.7, opacity: 0 },
          { scale: 1, opacity: 0.85, duration: 1.2 },
          '-=1.05',
        )
        .fromTo(
          '.hero-reveal',
          { y: 34, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85, stagger: 0.1 },
          '-=0.85',
        );
      introTlRef.current = tl;

      // Ambient bird glide
      gsap.to('.bird-wing', {
        scaleY: 0.35,
        duration: 0.55,
        repeat: -1,
        yoyo: true,
        stagger: 0.12,
        ease: 'sine.inOut',
        transformOrigin: 'center center',
      });

      // Scroll-driven camera push forward through the valley (like the reference hero!)
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.65,
        },
      });

      scrollTl
        .to(bgRef.current, { yPercent: 16, scale: 1.28, ease: 'none' }, 0)
        .to(sunRef.current, { yPercent: -26, xPercent: 18, scale: 1.45, opacity: 0.95, ease: 'none' }, 0)
        .to(birdsRef.current, { x: 420, y: -110, scale: 1.18, ease: 'none' }, 0)
        .to(birdsFarRef.current, { x: -240, y: -70, ease: 'none' }, 0)
        .to(contentRef.current, { yPercent: -28, opacity: 0, ease: 'none' }, 0);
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

      {/* Luminous living sunrise orb echoing the reference hero's focal disc */}
      <div
        ref={sunRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '7%',
          top: '29%',
          width: 'clamp(170px, 22vw, 310px)',
          aspectRatio: '1',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(255, 244, 200, 0.72) 0%, rgba(232, 184, 125, 0.34) 42%, rgba(212, 154, 90, 0) 72%)',
          mixBlendMode: 'screen',
          pointerEvents: 'none',
          zIndex: -2,
        }}
      />

      {/* Atmospheric veil for crisp serif contrast */}
      <div
        className="scene-veil"
        style={{
          background:
            'linear-gradient(108deg, rgba(10, 28, 19, 0.72) 0%, rgba(15, 38, 26, 0.34) 44%, rgba(10, 28, 19, 0.14) 75%, rgba(10, 24, 18, 0.56) 100%), linear-gradient(to bottom, rgba(8, 22, 16, 0.42) 0%, transparent 24%, transparent 66%, rgba(13, 35, 25, 0.96) 100%)',
        }}
      />
      <div className="mist-layer" aria-hidden="true" />
      <AmbientCanvas variant="nature" count={36} />

      {/* Flying bird silhouettes gliding smoothly on scroll */}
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
        }}
      >
        <path
          d="M-60 720 Q 420 520, 920 610 T 1520 480"
          fill="none"
          stroke="#DCE6D6"
          strokeWidth="1"
          strokeDasharray="6 10"
          opacity="0.22"
        />
        <g ref={birdsRef} fill="none" stroke="rgba(22, 42, 32, 0.72)" strokeWidth="2.4" strokeLinecap="round">
          <path className="bird-wing" d="M520 260 Q532 246 544 260 Q556 246 568 260" />
          <path className="bird-wing" d="M578 232 Q588 220 598 232 Q608 220 618 232" />
          <path className="bird-wing" d="M630 272 Q639 262 648 272 Q657 262 666 272" />
          <path className="bird-wing" d="M476 286 Q485 276 494 286 Q503 276 512 286" />
        </g>
        <g ref={birdsFarRef} fill="none" stroke="rgba(248, 250, 248, 0.55)" strokeWidth="1.6" strokeLinecap="round">
          <path className="bird-wing" d="M980 210 Q987 202 994 210 Q1001 202 1008 210" />
          <path className="bird-wing" d="M1022 226 Q1028 219 1034 226 Q1040 219 1046 226" />
          <path className="bird-wing" d="M948 228 Q954 222 960 228 Q966 222 972 228" />
        </g>
      </svg>

      {/* Main editorial centerpiece */}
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
