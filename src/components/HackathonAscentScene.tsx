import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShieldCheck, Trophy } from 'lucide-react';
import { CERTIFICATIONS, HACKATHONS } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

// Diagonal mountain bridge path shifted cleanly right of the left award plaques
const RUN_PATH =
  'M 560 695 L 740 595 L 910 500 L 1060 408 L 1220 315 L 1290 272';

const RUN_POINTS = [
  { x: 650, y: 645 },
  { x: 810, y: 556 },
  { x: 965, y: 465 },
  { x: 1125, y: 372 },
  { x: 1265, y: 288 },
];

export function HackathonAscentScene() {
  const stageRef = useRef<HTMLDivElement>(null);
  const runnerRef = useRef<SVGGElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [reachedSummit, setReachedSummit] = useState(false);
  const [showCerts, setShowCerts] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 821px)', () => {
      const pathEl = trailRef.current;
      const runnerEl = runnerRef.current;
      if (!pathEl || !runnerEl) return;

      const totalLen = pathEl.getTotalLength();
      const startPt = pathEl.getPointAtLength(0);
      runnerEl.setAttribute('transform', `translate(${startPt.x}, ${startPt.y})`);

      const proxy = { p: 0 };
      let lastIdx = -1;
      let lastSummit = false;

      gsap.to(proxy, {
        p: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: '+=290%',
          pin: true,
          scrub: 0.55,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: () => {
            const p = proxy.p;
            const pt = pathEl.getPointAtLength(p * totalLen);
            runnerEl.setAttribute('transform', `translate(${pt.x}, ${pt.y})`);

            const summit = p >= 0.88;
            if (summit !== lastSummit) {
              lastSummit = summit;
              setReachedSummit(summit);
            }

            const idx = Math.min(HACKATHONS.length - 1, Math.floor(p * HACKATHONS.length * 1.12));
            if (idx !== lastIdx) {
              lastIdx = idx;
              setActiveIdx(idx);
            }
          },
        },
      });
    });

    return () => mm.revert();
  }, []);

  const current = HACKATHONS[activeIdx];

  return (
    <section
      id="awards"
      style={{ position: 'relative', backgroundColor: '#F4F3EF', overflow: 'hidden' }}
      aria-labelledby="awards-heading"
    >
      {/* PINNED MONOCHROME INK MOUNTAIN ASCENT (homage to video 01:24–01:48!) */}
      <div
        ref={stageRef}
        style={{
          position: 'relative',
          minHeight: '100svh',
          backgroundColor: '#F4F3EF',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
        }}
      >
        <svg
          viewBox="0 0 1440 840"
          preserveAspectRatio="xMidYMax slice"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#E84C3D" stopOpacity="0.92" />
              <stop offset="45%" stopColor="#E84C3D" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#E84C3D" stopOpacity="0" />
            </radialGradient>
            <pattern id="peakHatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-32)">
              <line x1="0" y1="0" x2="0" y2="8" stroke="#18181A" strokeWidth="1.5" opacity="0.35" />
            </pattern>
          </defs>

          {/* Towering distant monochrome ink peak */}
          <path
            d="M420 790 L860 220 L980 285 L1145 100 L1440 430 L1440 790 Z"
            fill="#DCDBD6"
            stroke="#1A1A1C"
            strokeWidth="2"
          />
          <path
            d="M420 790 L860 220 L980 285 L1145 100 L1440 430 L1440 790 Z"
            fill="url(#peakHatch)"
          />
          <path d="M1145 100 L1110 265 L1215 390" fill="none" stroke="#FFFFFF" strokeWidth="3.5" opacity="0.65" />

          {/* Sweeping speed lines (video 01:24 atmosphere) */}
          <g stroke="#18181A" strokeWidth="1.2" opacity="0.16">
            <line x1="0" y1="210" x2="720" y2="210" />
            <line x1="180" y1="305" x2="980" y2="305" />
            <line x1="40" y1="420" x2="880" y2="420" />
            <line x1="260" y1="530" x2="1120" y2="530" />
          </g>

          {/* Pine trees silhouettes along lower ridge */}
          {[
            { x: 140, y: 690, s: 1.0 },
            { x: 205, y: 665, s: 0.78 },
            { x: 1280, y: 640, s: 1.1 },
            { x: 1350, y: 620, s: 0.9 },
          ].map((t, i) => (
            <polygon
              key={i}
              points={`${t.x},${t.y - 75 * t.s} ${t.x - 22 * t.s},${t.y} ${t.x + 22 * t.s},${t.y}`}
              fill="#1E1E20"
            />
          ))}

          {/* Diagonal Suspension Bridge & Cliff Path */}
          <path d="M0 800 L560 695 L1290 272 L1440 272 L1440 840 L0 840 Z" fill="#18181A" />
          <path ref={trailRef} d={RUN_PATH} fill="none" stroke="#FFFFFF" strokeWidth="4" strokeDasharray="10 8" />
          {/* Bridge rail posts */}
          {[590, 680, 770, 860, 950, 1040, 1130, 1220].map((bx, i) => {
            const by = 678 - i * 52;
            return <line key={bx} x1={bx} y1={by} x2={bx} y2={by - 28} stroke="#111111" strokeWidth="2.5" />;
          })}

          {/* Milestone Glow Dots along Bridge */}
          {RUN_POINTS.map((pt, i) => (
            <g key={i}>
              <circle
                cx={pt.x}
                cy={pt.y}
                r={i === activeIdx ? 12 : 6}
                fill={i <= activeIdx ? '#E84C3D' : '#555'}
                opacity={i === activeIdx ? 0.95 : 0.6}
              />
            </g>
          ))}

          {/* Summit Pedestal */}
          <g transform="translate(1295, 272)">
            <circle cx="0" cy="-65" r={reachedSummit ? 95 : 35} fill="url(#lanternGlow)" />
          </g>

          {/* Flocking Birds above summit */}
          <g fill="none" stroke="#18181A" strokeWidth="1.8" strokeLinecap="round">
            <path className="wing-flap" d="M620 175 Q628 167 636 175 Q644 167 652 175" />
            <path className="wing-flap-slow" d="M668 158 Q674 152 680 158 Q686 152 692 158" />
          </g>

          {/* SILHOUETTE TRAVELER with fluttering coral scarf & glowing ember / trophy! */}
          <g ref={runnerRef} transform="translate(120, 690)">
            {/* Ambient glowing coral aura */}
            <circle cx={reachedSummit ? 0 : 24} cy={reachedSummit ? -98 : -44} r={reachedSummit ? 64 : 42} fill="url(#lanternGlow)" />
            {/* Fluttering coral scarf */}
            <path d="M-4 -54 Q-28 -60 -46 -46 Q-30 -40 -6 -48 Z" fill="#E84C3D" />
            {/* Body silhouette */}
            <line x1="0" y1="-26" x2={reachedSummit ? -10 : -18} y2="0" stroke="#111111" strokeWidth="7" strokeLinecap="round" />
            <line x1="0" y1="-26" x2={reachedSummit ? 10 : 18} y2="0" stroke="#111111" strokeWidth="7" strokeLinecap="round" />
            <path d="M-10 -50 L10 -50 L12 -22 L-12 -22 Z" fill="#111111" />
            {/* Head + traveler conical hat (classic silhouette!) */}
            <circle cx="0" cy="-60" r="8" fill="#111111" />
            <polygon points="-18,-62 0,-75 18,-62" fill="#111111" />

            {reachedSummit ? (
              /* Summit pose: raises glowing coral Trophy overhead! */
              <g>
                <line x1="-8" y1="-48" x2="-14" y2="-82" stroke="#111111" strokeWidth="5.5" strokeLinecap="round" />
                <line x1="8" y1="-48" x2="14" y2="-82" stroke="#111111" strokeWidth="5.5" strokeLinecap="round" />
                <path d="M-15 -110 H15 L10 -86 H-10 Z" fill="#E84C3D" stroke="#111111" strokeWidth="2" />
                <rect x="-4" y="-86" width="8" height="8" fill="#111111" />
                <rect x="-10" y="-79" width="20" height="4" fill="#111111" />
              </g>
            ) : (
              /* Climbing pose: carries glowing coral ember lantern forward */
              <g>
                <line x1="8" y1="-46" x2="26" y2="-40" stroke="#111111" strokeWidth="5.5" strokeLinecap="round" />
                <circle cx="28" cy="-40" r="8" fill="#E84C3D" stroke="#FFFFFF" strokeWidth="2" />
              </g>
            )}
          </g>
        </svg>

        {/* Left-side Skewed Comic/Woodblock Award Plaque popping sharply per hackathon! */}
        <div className="container desktop-only" style={{ position: 'relative', zIndex: 3 }}>
          <div style={{ maxWidth: '390px' }}>
            <p
              style={{
                fontSize: '0.74rem',
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--coral)',
                marginBottom: '0.65rem',
              }}
            >
              Hackathons &amp; Recognition · {activeIdx + 1} / {HACKATHONS.length}
            </p>
            <h2
              id="awards-heading"
              className="font-display"
              style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', fontWeight: 700, marginBottom: '1.4rem', lineHeight: 1.05 }}
            >
              The <span className="italic-coral">ascent.</span>
            </h2>

            <div key={current.id} className="award-plaque plaque-snap">
              <p style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#555' }}>
                Hackathon Milestone 0{activeIdx + 1}
              </p>
              <h3 className="font-display" style={{ fontSize: '1.85rem', fontWeight: 800, lineHeight: 1.1, marginTop: '0.2rem' }}>
                {current.title}
              </h3>
              <span className="award-plaque-ribbon">
                <Trophy size={13} />
                {current.award}
              </span>
              <p style={{ fontSize: '0.96rem', color: '#2E2E30', lineHeight: 1.5 }}>
                {current.description}
              </p>
            </div>

            {/* Quick jump buttons */}
            <div style={{ marginTop: '1.6rem', display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
              {HACKATHONS.map((h, i) => (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => {
                    setActiveIdx(i);
                    setReachedSummit(i === HACKATHONS.length - 1);
                  }}
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    padding: '0.32rem 0.65rem',
                    border: '2px solid #111',
                    background: i === activeIdx ? '#E84C3D' : '#FFFFFF',
                    color: i === activeIdx ? '#FFFFFF' : '#111111',
                  }}
                >
                  0{i + 1}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile stacked plaques */}
        <div className="container mobile-only" style={{ position: 'relative', zIndex: 3, paddingBlock: '5rem' }}>
          <h2 className="font-display" style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '1.5rem' }}>
            The <span className="italic-coral">ascent.</span>
          </h2>
          <div style={{ display: 'grid', gap: '1.25rem' }}>
            {HACKATHONS.map((h) => (
              <div key={h.id} className="award-plaque" style={{ maxWidth: '100%' }}>
                <h3 className="font-display" style={{ fontSize: '1.45rem', fontWeight: 800 }}>
                  {h.title}
                </h3>
                <span className="award-plaque-ribbon">
                  <Trophy size={12} /> {h.award}
                </span>
                <p style={{ fontSize: '0.92rem', color: '#2E2E30' }}>{h.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Expandable 12 Certifications Bar right beneath summit */}
      <div
        style={{
          background: '#141414',
          color: '#F7F5F0',
          paddingBlock: '2.75rem',
          borderTop: '3px solid #E84C3D',
        }}
      >
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <ShieldCheck size={22} color="#E84C3D" />
              <span className="font-display" style={{ fontSize: '1.5rem', fontWeight: 600 }}>
                12 Certifications from the Original 3D Room
              </span>
            </div>
            <button
              type="button"
              onClick={() => setShowCerts((v) => !v)}
              style={{
                padding: '0.55rem 1.2rem',
                border: '2px solid #F7F5F0',
                fontSize: '0.8rem',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                background: showCerts ? '#E84C3D' : 'transparent',
                color: '#FFFFFF',
              }}
            >
              {showCerts ? 'Hide Certifications' : 'Show All 12 Certifications'}
            </button>
          </div>

          {showCerts && (
            <div
              style={{
                marginTop: '2rem',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 240px), 1fr))',
                gap: '0.85rem 1.75rem',
                borderTop: '1px solid rgba(255,255,255,0.14)',
                paddingTop: '1.5rem',
              }}
            >
              {CERTIFICATIONS.map((c) => (
                <div key={c.title} style={{ paddingBlock: '0.55rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                  <p style={{ fontWeight: 600, fontSize: '0.96rem' }}>{c.title}</p>
                  <p style={{ fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#E84C3D' }}>
                    {c.focus}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
