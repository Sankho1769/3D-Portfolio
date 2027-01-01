import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { InkSailboat, InkSeaForeground, InkSunRipples } from './InkArtPrimitives';

gsap.registerPlugin(ScrollTrigger);

export function SeaHeroScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftMtnRef = useRef<SVGGElement>(null);
  const rightMtnRef = useRef<SVGGElement>(null);
  const sunRef = useRef<SVGGElement>(null);
  const boatRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const birdsRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      // Crisp opening entrance matching video 00:00
      gsap.from('.hero-ink-in', {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
      });

      // Scroll choreography matching video 00:00 → 00:02: mountains part, sun drifts right, boat glides!
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.55,
        },
      });

      tl.to(leftMtnRef.current, { x: -340, y: 30, opacity: 0.35, ease: 'none' }, 0)
        .to(rightMtnRef.current, { x: 340, y: 30, opacity: 0.35, ease: 'none' }, 0)
        .to(sunRef.current, { x: 250, scale: 1.18, y: -15, ease: 'none', transformOrigin: '720px 560px' }, 0)
        .to(boatRef.current, { x: 180, ease: 'none' }, 0)
        .to(birdsRef.current, { x: 190, y: -70, ease: 'none' }, 0)
        .to(titleRef.current, { y: -90, opacity: 0, ease: 'none' }, 0);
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
        backgroundColor: 'var(--paper)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
      aria-label="Opening Scene"
    >
      {/* Full-bleed ink-illustrated mountain & rising sun canvas */}
      <svg
        viewBox="0 0 1440 840"
        preserveAspectRatio="xMidYMax slice"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
        }}
        aria-hidden="true"
      >
        <defs>
          <pattern id="inkHatchL" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#1E1E20" strokeWidth="1.6" opacity="0.45" />
          </pattern>
          <pattern id="inkHatchR" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
            <line x1="0" y1="0" x2="0" y2="7" stroke="#1E1E20" strokeWidth="1.6" opacity="0.45" />
          </pattern>
        </defs>

        {/* Giant Coral Sun rising from water */}
        <g ref={sunRef}>
          <circle cx="720" cy="596" r="142" fill="#E84C3D" />
          {/* Woodblock horizontal wave cuts inside upper sun */}
          <rect x="572" y="546" width="296" height="4" fill="#F7F5F0" opacity="0.5" />
          <rect x="578" y="564" width="284" height="5" fill="#F7F5F0" opacity="0.62" />
          <rect x="578" y="582" width="284" height="6" fill="#F7F5F0" opacity="0.78" />
          {/* Mask lower half below horizon so reflection bars shimmer cleanly over paper water */}
          <rect x="560" y="598" width="320" height="160" fill="#F7F5F0" />
          <InkSunRipples cx={720} yStart={608} width={310} />
        </g>

        {/* Flocking Birds */}
        <g ref={birdsRef} fill="none" stroke="#141414" strokeWidth="2.2" strokeLinecap="round">
          <path className="wing-flap" d="M840 430 Q848 420 856 430 Q864 420 872 430" />
          <path className="wing-flap-slow" d="M882 404 Q889 395 896 404 Q903 395 910 404" />
          <path className="wing-flap" d="M915 442 Q921 435 927 442 Q933 435 939 442" />
          <path className="wing-flap-slow" d="M812 454 Q817 448 822 454 Q827 448 832 454" />
        </g>

        {/* Left Ink Mountain Range (parts left on scroll!) */}
        <g ref={leftMtnRef}>
          <path
            d="M-40 600 L110 420 L185 456 L295 368 L410 468 L510 515 L605 598 L-40 598 Z"
            fill="#C9C7C1"
            stroke="#1A1A1C"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M-40 600 L110 420 L185 456 L295 368 L410 468 L510 515 L605 598 Z"
            fill="url(#inkHatchL)"
          />
          <path
            d="M-40 600 L82 465 L195 510 L320 438 L455 548 L565 598 Z"
            fill="#9B9993"
            opacity="0.7"
          />
          <path d="M110 420 L146 598 M295 368 L260 598 M410 468 L395 598" stroke="#111" strokeWidth="1.5" opacity="0.55" />
        </g>

        {/* Right Ink Mountain Range (parts right on scroll!) */}
        <g ref={rightMtnRef}>
          <path
            d="M840 598 L935 512 L1050 455 L1145 352 L1265 446 L1365 390 L1490 500 L1490 598 Z"
            fill="#C9C7C1"
            stroke="#1A1A1C"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M840 598 L935 512 L1050 455 L1145 352 L1265 446 L1365 390 L1490 500 L1490 598 Z"
            fill="url(#inkHatchR)"
          />
          <path
            d="M885 598 L985 526 L1120 448 L1245 508 L1390 432 L1490 540 L1490 598 Z"
            fill="#9B9993"
            opacity="0.7"
          />
          <path d="M1145 352 L1178 598 M1265 446 L1242 598 M1365 390 L1340 598" stroke="#111" strokeWidth="1.5" opacity="0.55" />
        </g>

        {/* Horizon line & calm sketched water */}
        <line x1="0" y1="598" x2="1440" y2="598" stroke="#141414" strokeWidth="2.2" />
        <g stroke="#141414" strokeWidth="1.4" opacity="0.32" strokeLinecap="round">
          <line x1="120" y1="628" x2="340" y2="628" />
          <line x1="220" y1="664" x2="480" y2="664" />
          <line x1="940" y1="636" x2="1220" y2="636" />
          <line x1="1060" y1="678" x2="1340" y2="678" />
          <line x1="400" y1="708" x2="620" y2="708" />
          <line x1="880" y1="712" x2="1100" y2="712" />
        </g>

        {/* Foreground dark ink waves */}
        <InkSeaForeground />
      </svg>

      {/* Gliding Ink Sailboat */}
      <div
        ref={boatRef}
        style={{
          position: 'absolute',
          left: 'clamp(4%, 9vw, 12%)',
          bottom: 'clamp(46px, 8vh, 84px)',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      >
        <InkSailboat className="sail-bob" />
      </div>

      {/* Centered Editorial Headline matching video 00:00 */}
      <div
        ref={titleRef}
        style={{
          position: 'relative',
          zIndex: 3,
          textAlign: 'center',
          paddingTop: 'clamp(7.5rem, 17vh, 11.5rem)',
          paddingInline: 'var(--gutter)',
        }}
      >
        <h1
          className="font-display hero-ink-in"
          style={{
            fontSize: 'clamp(2.9rem, 7.6vw, 6.2rem)',
            fontWeight: 700,
            lineHeight: 1.02,
            letterSpacing: '-0.03em',
            color: 'var(--ink)',
          }}
        >
          Shubham <span style={{ fontStyle: 'italic', fontWeight: 500 }}>Banerjee</span>
        </h1>
        <p
          className="hero-ink-in"
          style={{
            marginTop: '0.85rem',
            fontSize: 'clamp(0.98rem, 1.45vw, 1.24rem)',
            fontWeight: 500,
            color: 'var(--ink-soft)',
            letterSpacing: '0.01em',
          }}
        >
          Full Stack &amp; 3D Web Developer
        </p>
      </div>

      {/* Subtle Scroll Hint at bottom center */}
      <div
        className="hero-ink-in scroll-cue"
        style={{
          position: 'relative',
          zIndex: 4,
          textAlign: 'center',
          paddingBottom: '1.1rem',
          fontSize: '0.78rem',
          letterSpacing: '0.08em',
          color: '#F7F5F0',
        }}
      >
        <a href="#about">↓ Scroll to explore</a>
      </div>
    </section>
  );
}
