import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SketchParticles } from './SketchParticles';

gsap.registerPlugin(ScrollTrigger);

export function SeaHeroScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const birdsRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgRef.current,
        { scale: 1.07, opacity: 0.85 },
        { scale: 1.0, opacity: 1, duration: 1.25, ease: 'power3.out' },
      );

      gsap.from('.hero-ink-in', {
        y: 16,
        duration: 0.65,
        stagger: 0.06,
        ease: 'power3.out',
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.55,
        },
      });

      tl.to(bgRef.current, { yPercent: 12, scale: 1.14, ease: 'none' }, 0)
        .to(birdsRef.current, { x: 240, y: -90, ease: 'none' }, 0)
        .to(titleRef.current, { y: -85, opacity: 0, ease: 'none' }, 0);

      // Gentle pointer parallax on desktop hover devices
      const section = sectionRef.current;
      const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      const onMove = (e: MouseEvent) => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 14;
        const ny = (e.clientY / window.innerHeight - 0.5) * 10;
        gsap.to(birdsRef.current, { x: nx * 1.8, y: ny * 1.4, duration: 0.9, ease: 'power2.out', overwrite: 'auto' });
        gsap.to(titleRef.current, { x: -nx * 0.45, duration: 0.9, ease: 'power2.out', overwrite: 'auto' });
      };
      if (canHover && section) {
        section.addEventListener('mousemove', onMove);
        return () => section.removeEventListener('mousemove', onMove);
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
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
      aria-label="Opening Scene"
    >
      {/* Uploaded Woodblock Pen-and-Ink Nature Hero */}
      <picture className="scene-picture">
        <source media="(max-width: 768px)" srcSet="/images/ink-nature-hero-sm.webp" />
        <img
          ref={bgRef}
          src="/images/ink-nature-hero.webp"
          className="hero-mobile-img"
          alt="Hand-etched woodblock ink illustration of mountains, gnarled tree, waterfall, sailboat, and vermilion rising sun on warm ivory paper"
          style={{ willChange: 'transform' }}
          fetchPriority="high"
        />
      </picture>

      {/* Delicate drifting vermilion blossom petals */}
      <SketchParticles variant="petals" count={18} />

      {/* Soft ivory halo tucked into upper sky so headline pops while sun & mountains stay rich */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 46% 24% at 50% 21%, rgba(244, 239, 229, 0.9) 0%, rgba(244, 239, 229, 0.52) 60%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Animated soaring ink bird silhouettes */}
      <svg
        viewBox="0 0 1440 840"
        preserveAspectRatio="xMidYMid slice"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
        aria-hidden="true"
      >
        <g ref={birdsRef} fill="none" stroke="#171717" strokeWidth="2.2" strokeLinecap="round" opacity="0.72">
          <path className="wing-flap" d="M640 245 Q649 235 658 245 Q667 235 676 245" />
          <path className="wing-flap-slow" d="M694 218 Q702 209 710 218 Q718 209 726 218" />
          <path className="wing-flap" d="M742 256 Q749 248 756 256 Q763 248 770 256" />
        </g>
      </svg>

      {/* Editorial Headline perched cleanly in the open cream sky */}
      <div
        ref={titleRef}
        style={{
          position: 'relative',
          zIndex: 3,
          textAlign: 'center',
          paddingTop: 'clamp(4.8rem, 10vh, 6.8rem)',
          paddingInline: 'var(--gutter)',
        }}
      >
        <p
          className="hero-ink-in"
          style={{
            display: 'inline-block',
            fontSize: '0.72rem',
            fontWeight: 700,
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: 'var(--evolution-crimson)',
            background: 'rgba(244, 239, 229, 0.86)',
            padding: '0.28rem 0.8rem',
            border: '1px solid rgba(215, 67, 59, 0.25)',
            marginBottom: '0.75rem',
          }}
        >
          Pencil · Charcoal · Ink
        </p>
        <h1
          className="font-display hero-ink-in"
          style={{
            fontSize: 'clamp(2.9rem, 7.2vw, 5.9rem)',
            fontWeight: 700,
            lineHeight: 1.02,
            letterSpacing: '-0.03em',
            color: 'var(--evolution-ink)',
            textShadow: '0 2px 18px rgba(244, 239, 229, 0.9)',
          }}
        >
          Aditiya <span style={{ fontStyle: 'italic', fontWeight: 500, color: 'var(--evolution-crimson)' }}>Samaddar</span>
        </h1>
        <p
          className="hero-ink-in"
          style={{
            marginTop: '0.7rem',
            fontSize: 'clamp(0.98rem, 1.4vw, 1.2rem)',
            fontWeight: 700,
            color: '#171717',
            textShadow: '0 1px 12px rgba(244, 239, 229, 0.95)',
          }}
        >
          Sketch Artist &amp; Visual Storyteller
        </p>
      </div>

      {/* Scroll cue */}
      <div
        className="hero-ink-in scroll-cue"
        style={{
          position: 'relative',
          zIndex: 4,
          textAlign: 'center',
          paddingBottom: '1.25rem',
          fontSize: '0.78rem',
          fontWeight: 700,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: 'var(--evolution-ink)',
        }}
      >
        <a
          href="#about"
          style={{
            display: 'inline-block',
            padding: '0.4rem 1rem',
            background: 'rgba(244, 239, 229, 0.88)',
            border: '1.5px solid #171717',
          }}
        >
          ↓ Open the sketchbook
        </a>
      </div>
    </section>
  );
}
