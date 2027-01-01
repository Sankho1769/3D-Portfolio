import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { OWNER } from '../data/portfolio';
import { InkSailboat, InkSeaForeground, InkSunRipples } from './InkArtPrimitives';

gsap.registerPlugin(ScrollTrigger);

/**
 * Continuous Pinned Ink Horizon uniting video timestamps 00:04 → 00:21:
 *   Beat 1 (00:04): "Built to last." + Striped Lighthouse & rotating beam
 *   Beat 2 (00:10): "What I build."  + Horizontal passing Train & rising Skyline
 *   Beat 3 (00:18): "How I build."   + Coral Sun morphs into spinning Globe + Satellite!
 */
export function JourneyStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const lighthouseRef = useRef<SVGGElement>(null);
  const beamRef = useRef<SVGPolygonElement>(null);
  const trainRef = useRef<SVGGElement>(null);
  const skylineRef = useRef<SVGGElement>(null);
  const sunCircleRef = useRef<SVGCircleElement>(null);
  const sunLinesRef = useRef<SVGGElement>(null);
  const globeRef = useRef<SVGGElement>(null);
  const satelliteRef = useRef<SVGGElement>(null);
  const boatRef = useRef<HTMLDivElement>(null);
  const beat1Ref = useRef<HTMLDivElement>(null);
  const beat2Ref = useRef<HTMLDivElement>(null);
  const beat3Ref = useRef<HTMLDivElement>(null);
  const beat2SubRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 821px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: '+=340%',
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Boat glides calmly all the way across the sea beneath every chapter!
      tl.fromTo(boatRef.current, { x: -40 }, { x: 960, ease: 'none', duration: 1 }, 0);

      // BEAT 1 (0.00–0.32): Lighthouse rises + sweeping beam rotates across the sky
      tl.fromTo(
        lighthouseRef.current,
        { y: 120, opacity: 1 },
        { y: 0, opacity: 1, duration: 0.14, ease: 'power2.out' },
        0,
      )
        .fromTo(
          beamRef.current,
          { rotation: -22, transformOrigin: '1055px 258px', opacity: 0.42 },
          { rotation: 48, transformOrigin: '1055px 258px', opacity: 0.25, duration: 0.28, ease: 'none' },
          0,
        )
        .to(lighthouseRef.current, { y: 420, opacity: 0, duration: 0.14, ease: 'power2.in' }, 0.28)
        .to(beat1Ref.current, { y: -32, opacity: 0, duration: 0.08 }, 0.27);

      // BEAT 2 (0.31–0.66): Skyline rises + horizontal Train rushes right-to-left across the tracks!
      tl.fromTo(beat2Ref.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.08 }, 0.31)
        .fromTo(
          skylineRef.current,
          { y: 210, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.16, ease: 'power2.out' },
          0.32,
        )
        .fromTo(
          trainRef.current,
          { x: 1520, opacity: 1 },
          { x: -1380, opacity: 1, duration: 0.34, ease: 'none' },
          0.32,
        )
        .to(skylineRef.current, { y: 220, opacity: 0, duration: 0.12 }, 0.62)
        .to(beat2Ref.current, { y: -32, opacity: 0, duration: 0.08 }, 0.63);

      // Swap Beat 2 subtitle mid-train just like video 00:12 → 00:15
      tl.to(
        beat2SubRef.current,
        {
          duration: 0.01,
          onStart: () => {
            if (beat2SubRef.current)
              beat2SubRef.current.textContent = 'Backend Systems · Databases · Cloud & DevOps · Security';
          },
          onReverseComplete: () => {
            if (beat2SubRef.current)
              beat2SubRef.current.textContent = 'Frontend · UI/UX Design · Mobile · Interactive 3D';
          },
        },
        0.48,
      );

      // BEAT 3 (0.66–1.00): Anchored coral sun transforms into spinning Globe + curved arcs + Satellite!
      tl.fromTo(beat3Ref.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.09 }, 0.68)
        .to(sunLinesRef.current, { opacity: 0, duration: 0.1 }, 0.65)
        .to(
          sunCircleRef.current,
          { cy: 438, r: 192, duration: 0.18, ease: 'power2.inOut' },
          0.66,
        )
        .fromTo(
          globeRef.current,
          { scale: 0.45, opacity: 0, rotation: -35, transformOrigin: '1050px 438px' },
          { scale: 0.88, opacity: 1, rotation: 35, transformOrigin: '1050px 438px', duration: 0.24, ease: 'power2.out' },
          0.68,
        )
        .fromTo(
          satelliteRef.current,
          { rotation: -25, transformOrigin: '1050px 438px', opacity: 0 },
          { rotation: 210, transformOrigin: '1050px 438px', opacity: 1, duration: 0.3, ease: 'none' },
          0.7,
        );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="about"
      style={{ position: 'relative', backgroundColor: 'var(--paper)' }}
      aria-label="About, Capabilities, and Process"
    >
      <div
        ref={stageRef}
        style={{
          position: 'relative',
          minHeight: '100svh',
          overflow: 'hidden',
          backgroundColor: 'var(--paper)',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        {/* Full-bleed Ink Canvas */}
        <svg
          viewBox="0 0 1440 840"
          preserveAspectRatio="xMidYMax slice"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
          aria-hidden="true"
        >
          {/* Soft coral ink wash sweep behind left editorial text */}
          <rect x="0" y="250" width="900" height="175" fill="url(#coralSweep)" opacity="0.26" />
          <defs>
            <linearGradient id="coralSweep" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E84C3D" stopOpacity="0" />
              <stop offset="35%" stopColor="#E84C3D" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#E84C3D" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="beamGrad" x1="100%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#E84C3D" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#E84C3D" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Anchored Giant Coral Sun (becomes Globe in Beat 3!) */}
          <circle ref={sunCircleRef} cx="1050" cy="410" r="235" fill="#E84C3D" />
          <g ref={sunLinesRef}>
            <rect x="815" y="455" width="470" height="5" fill="#F7F5F0" opacity="0.42" />
            <rect x="830" y="485" width="440" height="6" fill="#F7F5F0" opacity="0.52" />
            <rect x="855" y="518" width="390" height="6" fill="#F7F5F0" opacity="0.62" />
            <InkSunRipples cx={1050} yStart={612} width={300} />
          </g>

          {/* Faint distant skyline line on horizon */}
          <g fill="none" stroke="#181818" strokeWidth="1.2" opacity="0.22">
            <path d="M0 640 H40 V575 H76 V640 H100 V540 H148 V640 H175 V588 H215 V640 H260 V558 H292 V640 H340 V595 H390 V640 H440 V548 H492 V640 H545 V575 H590 V640" />
          </g>

          {/* BEAT 1: Ink-drawn Striped Lighthouse + Rotating Coral Light Beam */}
          <g ref={lighthouseRef}>
            <polygon ref={beamRef} points="1055,258 380,45 520,-20" fill="url(#beamGrad)" />
            {/* Tower base */}
            <path d="M945 710 L995 310 L1115 310 L1165 710 Z" fill="#FFFFFF" stroke="#111111" strokeWidth="4" />
            {/* Coral stripes */}
            <polygon points="984,395 1126,395 1138,480 973,480" fill="#E84C3D" stroke="#111111" strokeWidth="3" />
            <polygon points="962,560 1148,560 1160,655 950,655" fill="#E84C3D" stroke="#111111" strokeWidth="3" />
            {/* Gallery balcony & lantern room */}
            <rect x="975" y="295" width="160" height="20" fill="#111111" />
            <rect x="998" y="228" width="114" height="68" fill="#111111" />
            <rect x="1028" y="242" width="54" height="40" fill="#F7F5F0" />
            <circle cx="1055" cy="260" r="11" fill="#E84C3D" />
            <path d="M988 228 L1055 182 L1122 228 Z" fill="#111111" />
            <line x1="1055" y1="182" x2="1055" y2="152" stroke="#111111" strokeWidth="4" />
            {/* Windows */}
            <rect x="1044" y="425" width="22" height="32" rx="11" fill="#111111" />
            <rect x="1044" y="592" width="22" height="34" rx="11" fill="#111111" />
          </g>

          {/* BEAT 2: Rising Modern City Skyline behind Train */}
          <g ref={skylineRef} opacity="0">
            {[
              { x: 830, y: 495, w: 48, h: 205 },
              { x: 888, y: 430, w: 60, h: 270 },
              { x: 958, y: 370, w: 68, h: 330 },
              { x: 1036, y: 455, w: 54, h: 245 },
              { x: 1100, y: 405, w: 62, h: 295 },
              { x: 1172, y: 478, w: 58, h: 222 },
            ].map((b, i) => (
              <g key={i}>
                <rect x={b.x} y={b.y} width={b.w} height={b.h} fill={i % 2 === 0 ? '#111111' : '#FFFFFF'} stroke="#111111" strokeWidth="3" />
                <line x1={b.x + 12} y1={b.y + 24} x2={b.x + b.w - 12} y2={b.y + 24} stroke={i % 2 === 0 ? '#F7F5F0' : '#111111'} strokeWidth="2.5" opacity="0.65" />
                <line x1={b.x + 12} y1={b.y + 46} x2={b.x + b.w - 12} y2={b.y + 46} stroke={i % 2 === 0 ? '#F7F5F0' : '#111111'} strokeWidth="2.5" opacity="0.65" />
                <line x1={b.x + 12} y1={b.y + 68} x2={b.x + b.w - 12} y2={b.y + 68} stroke={i % 2 === 0 ? '#F7F5F0' : '#111111'} strokeWidth="2.5" opacity="0.65" />
              </g>
            ))}
          </g>

          {/* BEAT 2: Long Ink Commuter Train gliding right-to-left across tracks (homage to 00:12!) */}
          <g ref={trainRef} opacity="0">
            <line x1="-1500" y1="686" x2="2900" y2="686" stroke="#111111" strokeWidth="6" />
            {[0, 310, 620, 930].map((offset, idx) => (
              <g key={idx} transform={`translate(${offset}, 584)`}>
                <rect x="0" y="0" width="292" height="92" rx={idx === 0 ? '28' : '6'} fill="#FFFFFF" stroke="#111111" strokeWidth="4" />
                <rect x="0" y="54" width="292" height="14" fill="#E84C3D" />
                {[28, 86, 144, 202].map((wx) => (
                  <rect key={wx} x={wx} y="18" width="44" height="28" rx="4" fill="#141414" />
                ))}
                <circle cx="52" cy="96" r="9" fill="#111111" />
                <circle cx="240" cy="96" r="9" fill="#111111" />
              </g>
            ))}
          </g>

          {/* BEAT 3: Rotating Ink Wireframe Globe + Flight Arcs + Orbiting Satellite (00:18!) */}
          <g ref={globeRef} opacity="0">
            <circle cx="1050" cy="405" r="215" fill="none" stroke="#111111" strokeWidth="3.5" />
            <ellipse cx="1050" cy="405" rx="92" ry="215" fill="none" stroke="#111111" strokeWidth="2.4" />
            <ellipse cx="1050" cy="405" rx="160" ry="215" fill="none" stroke="#111111" strokeWidth="1.6" opacity="0.55" />
            <ellipse cx="1050" cy="405" rx="215" ry="68" fill="none" stroke="#111111" strokeWidth="2.2" />
            <ellipse cx="1050" cy="405" rx="200" ry="138" fill="none" stroke="#111111" strokeWidth="1.5" opacity="0.5" />
            {/* Stylized landmass ink shapes */}
            <path d="M965 305 Q1020 270 1075 300 Q1120 345 1085 385 Q1035 415 995 365 Z" fill="#111111" opacity="0.82" />
            <path d="M1085 430 Q1155 410 1190 470 Q1150 545 1090 515 Q1065 470 1085 430 Z" fill="#111111" opacity="0.82" />
            {/* Curved connection arcs */}
            <path d="M995 340 Q1080 250 1145 450" fill="none" stroke="#F7F5F0" strokeWidth="3" strokeDasharray="8 6" />
            <circle cx="995" cy="340" r="7" fill="#F7F5F0" stroke="#111111" strokeWidth="2.5" />
            <circle cx="1145" cy="450" r="7" fill="#F7F5F0" stroke="#111111" strokeWidth="2.5" />
            {/* Tilted orbital ring */}
            <ellipse cx="1050" cy="405" rx="295" ry="96" transform="rotate(-18 1050 405)" fill="none" stroke="#111111" strokeWidth="2.6" strokeDasharray="12 10" />
          </g>

          {/* Orbiting Ink Satellite */}
          <g ref={satelliteRef} opacity="0">
            <g transform="translate(1050, 140)">
              <rect x="-12" y="-8" width="24" height="16" fill="#FFFFFF" stroke="#111111" strokeWidth="2.4" />
              <rect x="-36" y="-6" width="20" height="12" fill="#111111" />
              <rect x="16" y="-6" width="20" height="12" fill="#111111" />
              <circle cx="0" cy="14" r="3.5" fill="#E84C3D" />
            </g>
          </g>

          <line x1="0" y1="688" x2="1440" y2="688" stroke="#141414" strokeWidth="2.4" />
          <InkSeaForeground />
        </svg>

        {/* Continuous gliding sailboat */}
        <div
          ref={boatRef}
          style={{
            position: 'absolute',
            left: '6%',
            bottom: 'clamp(46px, 8vh, 84px)',
            zIndex: 2,
            pointerEvents: 'none',
          }}
        >
          <InkSailboat />
        </div>

        {/* Left-aligned Editorial Story Chapters (swap smoothly over anchored horizon) */}
        <div className="container desktop-only" style={{ position: 'relative', zIndex: 4 }}>
          <div style={{ position: 'relative', maxWidth: '500px', minHeight: '280px' }}>
            {/* Beat 1 */}
            <div ref={beat1Ref} style={{ position: 'absolute', inset: 0 }}>
              <h2
                className="font-display"
                style={{ fontSize: 'clamp(2.5rem, 4.4vw, 3.8rem)', fontWeight: 700, lineHeight: 1.05 }}
              >
                Built to <span className="italic-coral">last.</span>
              </h2>
              <p style={{ marginTop: '1rem', fontSize: '1.08rem', color: 'var(--ink-soft)', maxWidth: '38ch' }}>
                I&apos;m <strong>{OWNER.name}</strong> ({OWNER.handle}) — I build full-stack web
                apps, mobile products, cloud systems, and interactive 3D worlds.
              </p>
              <div style={{ marginTop: '1.6rem', display: 'flex', flexWrap: 'wrap', gap: '1.4rem' }}>
                <a href="#work" className="ink-link">
                  See my work
                </a>
                <a href={OWNER.legacyRoomUrl} className="ink-link" style={{ color: 'var(--coral)' }}>
                  Enter 3D Room <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            {/* Beat 2 */}
            <div ref={beat2Ref} style={{ position: 'absolute', inset: 0, opacity: 0 }}>
              <h2
                className="font-display"
                style={{ fontSize: 'clamp(2.5rem, 4.4vw, 3.8rem)', fontWeight: 700, lineHeight: 1.05 }}
              >
                What I <span className="italic-coral">build.</span>
              </h2>
              <p
                style={{
                  marginTop: '0.75rem',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: 'var(--coral)',
                }}
              >
                12 Core Disciplines
              </p>
              <p
                ref={beat2SubRef}
                style={{ marginTop: '0.5rem', fontSize: '1.14rem', fontWeight: 600, color: 'var(--ink)' }}
              >
                Frontend · UI/UX Design · Mobile · Interactive 3D
              </p>
              <p style={{ marginTop: '0.7rem', fontSize: '0.96rem', color: 'var(--ink-muted)' }}>
                From responsive interfaces and APIs to WebGL experiences, real-time systems, and
                cloud deployments.
              </p>
              <div style={{ marginTop: '1.4rem' }}>
                <a href="#awards" className="ink-link">
                  View hackathons &amp; certs
                </a>
              </div>
            </div>

            {/* Beat 3 */}
            <div ref={beat3Ref} style={{ position: 'absolute', inset: 0, opacity: 0 }}>
              <h2
                className="font-display"
                style={{ fontSize: 'clamp(2.5rem, 4.4vw, 3.8rem)', fontWeight: 700, lineHeight: 1.05 }}
              >
                How I <span className="italic-coral">build.</span>
              </h2>
              <p style={{ marginTop: '1rem', fontSize: '1.06rem', color: 'var(--ink-soft)', maxWidth: '38ch' }}>
                I start with the real problem, map the architecture clearly, then design, engineer,
                test, and ship reliable systems.
              </p>
              <p style={{ marginTop: '0.85rem', fontSize: '0.94rem', color: 'var(--ink-muted)' }}>
                React, Node.js, Python, Go, SQL/NoSQL, Cloud &amp; DevOps, React Native, Three.js.
              </p>
              <div style={{ marginTop: '1.4rem' }}>
                <a href="#work" className="ink-link">
                  Explore flagship builds
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Clean stacked mobile fallback */}
        <div className="container mobile-only" style={{ position: 'relative', zIndex: 4, paddingBlock: '5.5rem' }}>
          <h2 className="font-display" style={{ fontSize: '2.5rem', fontWeight: 700, lineHeight: 1.08 }}>
            Built to <span className="italic-coral">last.</span>
          </h2>
          <p style={{ marginTop: '1rem', color: 'var(--ink-soft)' }}>
            I&apos;m <strong>{OWNER.name}</strong> ({OWNER.handle}) — full-stack web apps, mobile
            products, cloud systems, and interactive 3D worlds.
          </p>
          <div style={{ marginTop: '1.25rem', display: 'flex', gap: '1.2rem', flexWrap: 'wrap' }}>
            <a href="#work" className="ink-link">
              See my work
            </a>
            <a href={OWNER.legacyRoomUrl} className="ink-link" style={{ color: 'var(--coral)' }}>
              Enter 3D Room ↗
            </a>
          </div>
          <div style={{ marginTop: '2.25rem', paddingTop: '1.5rem', borderTop: '1.5px solid rgba(18,18,18,0.14)' }}>
            <h3 className="font-display" style={{ fontSize: '1.8rem' }}>
              What &amp; how I <span className="italic-coral">build.</span>
            </h3>
            <p style={{ marginTop: '0.6rem', color: 'var(--ink-muted)', fontSize: '0.95rem' }}>
              Frontend, UI/UX, Backend Systems, Databases, Cloud &amp; DevOps, Mobile, Cyber
              Security, System Design, Web3, and WebGL/3D.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
