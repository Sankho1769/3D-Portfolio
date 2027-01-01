import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { OWNER } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

/**
 * Pinned Continuous Woodblock Evolution Horizon:
 *   Beat 1 (City Woodblock)  → "Built to last." + passing ink train gliding across the arched bridge
 *   Beat 2 (Capabilities)    → "What I build."  + subtle transition dissolve into Smart World
 *   Beat 3 (Smart Woodblock) → "How I build."   + rotating teal orbital ring & satellite node!
 */
export function JourneyStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const cityBgRef = useRef<HTMLImageElement>(null);
  const smartLayerRef = useRef<HTMLDivElement>(null);
  const smartBgRef = useRef<HTMLImageElement>(null);
  const orbitRef = useRef<SVGGElement>(null);
  const beat1Ref = useRef<HTMLDivElement>(null);
  const beat2Ref = useRef<HTMLDivElement>(null);
  const beat3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 821px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: '+=270%',
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Beat 1: Gentle push across woodblock City & bridge
      tl.fromTo(cityBgRef.current, { scale: 1.02 }, { scale: 1.1, ease: 'none', duration: 0.6 }, 0)
        .to(beat1Ref.current, { y: -28, opacity: 0, duration: 0.1 }, 0.28);

      // Beat 2: Capabilities text slides cleanly in while Smart World begins dissolving in
      tl.fromTo(beat2Ref.current, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.1 }, 0.32)
        .to(beat2Ref.current, { y: -28, opacity: 0, duration: 0.1 }, 0.58)
        .fromTo(
          smartLayerRef.current,
          { opacity: 0 },
          { opacity: 1, ease: 'power1.inOut', duration: 0.26 },
          0.46,
        )
        .fromTo(smartBgRef.current, { scale: 1.09 }, { scale: 1.0, ease: 'none', duration: 0.54 }, 0.46);

      // Beat 3: "How I build." + rotating smart-teal orbital arcs over biophilic towers!
      tl.fromTo(beat3Ref.current, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.1 }, 0.64)
        .fromTo(
          orbitRef.current,
          { opacity: 0, rotation: -30, transformOrigin: '985px 385px' },
          { opacity: 0.9, rotation: 110, transformOrigin: '985px 385px', duration: 0.42, ease: 'none' },
          0.56,
        );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="about"
      style={{ position: 'relative', backgroundColor: 'var(--evolution-paper)' }}
      aria-label="About, Capabilities, and Process"
    >
      <div
        ref={stageRef}
        style={{
          position: 'relative',
          minHeight: '100svh',
          overflow: 'hidden',
          backgroundColor: 'var(--evolution-paper)',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        {/* Layer 1: Woodblock City & Bridge Plate */}
        <picture className="scene-picture">
          <source media="(max-width: 768px)" srcSet="/images/ink-city-world-sm.webp" />
          <img
            ref={cityBgRef}
            src="/images/ink-city-world.webp"
            alt="Hand-etched woodblock riverside city skyline, arched bridge, and vermilion sun on warm cream paper"
            style={{ willChange: 'transform' }}
          />
        </picture>

        {/* Layer 2: Woodblock Smart World Plate (dissolves smoothly in on scroll!) */}
        <div ref={smartLayerRef} style={{ position: 'absolute', inset: 0, opacity: 0 }}>
          <picture className="scene-picture">
            <source media="(max-width: 768px)" srcSet="/images/ink-smart-world-sm.webp" />
            <img
              ref={smartBgRef}
              src="/images/ink-smart-world.webp"
              alt="Hand-etched woodblock smart biophilic city with wind turbines, elevated transit, and smart-teal dotted network arcs"
              style={{ willChange: 'transform' }}
            />
          </picture>
        </div>

        {/* Subtle rotating Smart-Teal orbital arcs only (zero mismatched flat SVG train!) */}
        <svg
          viewBox="0 0 1440 840"
          preserveAspectRatio="xMidYMax slice"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 2 }}
          aria-hidden="true"
        >
          <g ref={orbitRef} opacity="0">
            <ellipse
              cx="985"
              cy="395"
              rx="285"
              ry="104"
              transform="rotate(-14 985 395)"
              fill="none"
              stroke="#2C8790"
              strokeWidth="2"
              strokeDasharray="10 8"
            />
            <circle cx="1258" cy="350" r="7" fill="#2C8790" stroke="#F4EFE5" strokeWidth="2" />
            <circle cx="722" cy="440" r="5" fill="#D7433B" />
          </g>
        </svg>

        {/* Feathered left paper scrim so copy reads cleanly without a hard seam */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 2,
            background:
              'linear-gradient(95deg, rgba(244, 239, 229, 0.9) 0%, rgba(244, 239, 229, 0.56) 34%, rgba(244, 239, 229, 0.12) 54%, transparent 72%)',
            pointerEvents: 'none',
          }}
        />

        {/* Left-aligned Editorial Story Chapters */}
        <div className="container desktop-only" style={{ position: 'relative', zIndex: 4 }}>
          <div style={{ position: 'relative', maxWidth: '470px', minHeight: '290px' }}>
            {/* Beat 1 */}
            <div ref={beat1Ref} style={{ position: 'absolute', inset: 0 }}>
              <p style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--evolution-crimson)', marginBottom: '0.6rem' }}>
                01 · Nature → City
              </p>
              <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 4.4vw, 3.8rem)', fontWeight: 700, lineHeight: 1.05 }}>
                Built to <span className="italic-coral">last.</span>
              </h2>
              <p style={{ marginTop: '1rem', fontSize: '1.05rem', color: 'var(--ink-soft)', maxWidth: '38ch' }}>
                I&apos;m <strong>{OWNER.name}</strong> ({OWNER.handle}) — I design and engineer
                full-stack web apps, mobile products, cloud systems, and interactive 3D worlds.
              </p>
              <div style={{ marginTop: '1.6rem', display: 'flex', flexWrap: 'wrap', gap: '1.4rem' }}>
                <a href="#work" className="ink-link">See my work</a>
                <a href={OWNER.legacyRoomUrl} className="ink-link" style={{ color: 'var(--evolution-crimson)' }}>
                  Enter 3D Room <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            {/* Beat 2 */}
            <div ref={beat2Ref} style={{ position: 'absolute', inset: 0, opacity: 0 }}>
              <p style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--evolution-crimson)', marginBottom: '0.6rem' }}>
                02 · Capabilities
              </p>
              <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 4.4vw, 3.8rem)', fontWeight: 700, lineHeight: 1.05 }}>
                What I <span className="italic-coral">build.</span>
              </h2>
              <p style={{ marginTop: '0.9rem', fontSize: '1.08rem', fontWeight: 600, color: 'var(--ink)' }}>
                Frontend · UI/UX · Backend · Cloud · Mobile · 3D
              </p>
              <p style={{ marginTop: '0.6rem', fontSize: '0.96rem', color: 'var(--ink-muted)' }}>
                Twelve core disciplines spanning responsive web architecture, APIs, databases,
                security, Web3, and interactive WebGL experiences.
              </p>
              <div style={{ marginTop: '1.4rem' }}>
                <a href="#awards" className="ink-link">View hackathons &amp; certs</a>
              </div>
            </div>

            {/* Beat 3 */}
            <div ref={beat3Ref} style={{ position: 'absolute', inset: 0, opacity: 0 }}>
              <p style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--evolution-smart-teal)', marginBottom: '0.6rem' }}>
                03 · City → Smart
              </p>
              <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 4.4vw, 3.8rem)', fontWeight: 700, lineHeight: 1.05 }}>
                How I <span style={{ fontStyle: 'italic', color: 'var(--evolution-smart-teal)' }}>connect.</span>
              </h2>
              <p style={{ marginTop: '1rem', fontSize: '1.04rem', color: 'var(--ink-soft)', maxWidth: '38ch' }}>
                Every system starts from a real problem — planned cleanly, built with discipline,
                and refined continuously as needs evolve.
              </p>
              <p style={{ marginTop: '0.75rem', fontSize: '0.92rem', color: 'var(--ink-muted)' }}>
                React, Node.js, Python, Go, SQL/NoSQL, Cloud &amp; DevOps, React Native, Three.js.
              </p>
              <div style={{ marginTop: '1.4rem' }}>
                <a href="#work" className="ink-link" style={{ color: 'var(--evolution-smart-teal)' }}>
                  Explore featured work
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile stacked summary */}
        <div className="container mobile-only" style={{ position: 'relative', zIndex: 4, paddingBlock: '5rem' }}>
          <h2 className="font-display" style={{ fontSize: '2.4rem', fontWeight: 700 }}>
            Built to <span className="italic-coral">last.</span>
          </h2>
          <p style={{ marginTop: '0.9rem', color: 'var(--ink-soft)' }}>
            I&apos;m <strong>{OWNER.name}</strong> ({OWNER.handle}) — full-stack web apps, mobile
            products, cloud systems, and interactive 3D worlds.
          </p>
          <div style={{ marginTop: '1.25rem', display: 'flex', gap: '1.2rem', flexWrap: 'wrap' }}>
            <a href="#work" className="ink-link">See my work</a>
            <a href={OWNER.legacyRoomUrl} className="ink-link" style={{ color: 'var(--evolution-crimson)' }}>
              Enter 3D Room ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
