import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STAGES } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const WORLD_COLOR = {
  nature: '#6F9B58',
  city: '#D49A5A',
  smart: '#76DCE5',
} as const;

// Smooth diagonal climbing mountain-to-future journey path (homage to reference video 01:26–01:48!)
const JOURNEY_PATH =
  'M 60 360 C 200 320, 260 220, 410 250 C 560 280, 620 140, 770 175 C 920 210, 990 95, 1140 70';

export function ProcessScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const beaconRef = useRef<SVGGElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    // Desktop: Pinned 7-stage scroll ascent where a glowing beacon rides along the exact SVG curve!
    mm.add('(min-width: 821px)', () => {
      const pathEl = pathRef.current;
      const beaconEl = beaconRef.current;
      if (!pathEl || !beaconEl) return;

      const totalLen = pathEl.getTotalLength();
      gsap.set(pathEl, { strokeDasharray: totalLen, strokeDashoffset: totalLen });

      const startPt = pathEl.getPointAtLength(0);
      beaconEl.setAttribute('transform', `translate(${startPt.x}, ${startPt.y})`);

      const proxy = { p: 0 };
      let lastIdx = -1;

      gsap.to(proxy, {
        p: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: '+=240%',
          pin: true,
          scrub: 0.55,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: () => {
            const p = proxy.p;
            const drawLen = p * totalLen;
            pathEl.style.strokeDashoffset = `${totalLen - drawLen}`;
            const pt = pathEl.getPointAtLength(drawLen);
            beaconEl.setAttribute('transform', `translate(${pt.x}, ${pt.y})`);

            const idx = Math.min(
              PROCESS_STAGES.length - 1,
              Math.floor(p * PROCESS_STAGES.length),
            );
            if (idx !== lastIdx) {
              lastIdx = idx;
              setActiveIndex(idx);
            }
          },
        },
      });
    });

    // Mobile: Clean unpinned list with progressive reveal
    mm.add('(max-width: 820px)', () => {
      gsap.from('.process-mobile-item', {
        y: 24,
        opacity: 0,
        stagger: 0.08,
        duration: 0.65,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          once: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  const currentStage = PROCESS_STAGES[activeIndex];
  const currentColor = WORLD_COLOR[currentStage.world];

  // Sample milestone coordinates along the exact path for crisp SVG markers
  const milestoneFractions = PROCESS_STAGES.map((_, i) => i / (PROCESS_STAGES.length - 1));
  const approxPoints = [
    { x: 60, y: 360 },
    { x: 240, y: 274 },
    { x: 410, y: 250 },
    { x: 590, y: 215 },
    { x: 770, y: 175 },
    { x: 965, y: 136 },
    { x: 1140, y: 70 },
  ];

  return (
    <section
      id="process"
      ref={sectionRef}
      style={{
        position: 'relative',
        background: 'linear-gradient(180deg, #181B20 0%, #102029 52%, #0C1F2B 100%)',
        color: 'var(--evo-paper)',
      }}
      aria-labelledby="process-heading"
    >
      <div
        ref={stageRef}
        className="scene"
        style={{
          minHeight: '100svh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          paddingBlock: 'clamp(5rem, 9vh, 7.5rem)',
        }}
      >
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '1.5rem',
              marginBottom: 'clamp(2rem, 5vh, 3.5rem)',
            }}
          >
            <div style={{ maxWidth: '620px' }}>
              <p className="kicker" style={{ color: currentColor, marginBottom: '0.85rem', transition: 'color 0.35s ease' }}>
                Scene 06 · Our Process — Scroll the Ascent
              </p>
              <h2
                id="process-heading"
                className="display-title"
                style={{ fontSize: 'var(--text-scene)', color: 'var(--evo-white)' }}
              >
                From raw terrain to <span className="display-italic">living</span> systems.
              </h2>
            </div>

            {/* Active kinetic milestone plaque (pops sharply as the beacon arrives!) */}
            <div
              key={currentStage.step}
              className="process-active-plaque"
              style={{
                maxWidth: '420px',
                borderLeft: `3px solid ${currentColor}`,
                paddingLeft: '1.35rem',
                paddingBlock: '0.35rem',
              }}
            >
              <div
                style={{
                  fontSize: '0.72rem',
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  color: currentColor,
                  fontWeight: 600,
                  marginBottom: '0.3rem',
                }}
              >
                Stage {currentStage.step} of 07 · {currentStage.world}
              </div>
              <h3
                className="font-display"
                style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.3rem)', color: '#fff', lineHeight: 1.15 }}
              >
                {currentStage.title}
              </h3>
              <p style={{ marginTop: '0.45rem', color: 'rgba(242, 240, 232, 0.85)', fontSize: '0.96rem' }}>
                {currentStage.summary}
              </p>
            </div>
          </div>

          {/* Desktop interactive ascending mountain-ridge SVG path */}
          <div className="process-svg-rail" style={{ position: 'relative' }}>
            <svg
              viewBox="0 0 1200 420"
              style={{ width: '100%', height: 'auto', overflow: 'visible', display: 'block' }}
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="evoAscentGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#6F9B58" />
                  <stop offset="48%" stopColor="#D49A5A" />
                  <stop offset="100%" stopColor="#76DCE5" />
                </linearGradient>
                <linearGradient id="ridgeFill" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="rgba(118, 220, 229, 0.14)" />
                  <stop offset="100%" stopColor="rgba(5, 24, 36, 0)" />
                </linearGradient>
                <filter id="beaconGlow" x="-100%" y="-100%" width="300%" height="300%">
                  <feGaussianBlur stdDeviation="6" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Soft mountain ridge silhouette underneath */}
              <path
                d="M 0 420 L 60 360 C 200 320, 260 220, 410 250 C 560 280, 620 140, 770 175 C 920 210, 990 95, 1140 70 L 1200 65 L 1200 420 Z"
                fill="url(#ridgeFill)"
              />

              {/* Faint dotted blueprint path */}
              <path
                d={JOURNEY_PATH}
                fill="none"
                stroke="rgba(248, 250, 248, 0.16)"
                strokeWidth="2"
                strokeDasharray="6 10"
              />

              {/* Scroll-drawn luminous ascent path */}
              <path
                ref={pathRef}
                d={JOURNEY_PATH}
                fill="none"
                stroke="url(#evoAscentGrad)"
                strokeWidth="3.5"
                strokeLinecap="round"
                filter="url(#beaconGlow)"
              />

              {/* Milestone Nodes */}
              {PROCESS_STAGES.map((stage, i) => {
                const pt = approxPoints[i] || { x: 60 + milestoneFractions[i] * 1080, y: 200 };
                const col = WORLD_COLOR[stage.world];
                const reached = i <= activeIndex;
                const active = i === activeIndex;
                return (
                  <g
                    key={stage.step}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setActiveIndex(i)}
                  >
                    {active && (
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="22"
                        fill="none"
                        stroke={col}
                        strokeWidth="1.5"
                        opacity="0.7"
                        className="beacon-pulse"
                      />
                    )}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={active ? 8 : 5.5}
                      fill={reached ? col : '#0C1F2B'}
                      stroke={reached ? '#FFFFFF' : 'rgba(248,250,248,0.45)'}
                      strokeWidth="2"
                    />
                    <text
                      x={pt.x}
                      y={pt.y + 34}
                      textAnchor="middle"
                      fill={active ? '#FFFFFF' : reached ? 'rgba(248,250,248,0.82)' : 'rgba(248,250,248,0.38)'}
                      fontSize="13"
                      fontWeight={active ? '600' : '400'}
                      letterSpacing="2"
                      style={{ textTransform: 'uppercase', fontFamily: 'Inter, sans-serif' }}
                    >
                      {stage.title}
                    </text>
                    <text
                      x={pt.x}
                      y={pt.y - 18}
                      textAnchor="middle"
                      fill={col}
                      fontSize="11"
                      opacity={reached ? 0.95 : 0.4}
                      style={{ fontFamily: 'Inter, sans-serif', letterSpacing: '1.5px' }}
                    >
                      {stage.step}
                    </text>
                  </g>
                );
              })}

              {/* The Traveling Beacon riding the curve directly on scroll! */}
              <g ref={beaconRef} filter="url(#beaconGlow)">
                <circle r="13" fill="rgba(248, 250, 248, 0.2)" stroke={currentColor} strokeWidth="2" />
                <circle r="5" fill="#FFFFFF" />
              </g>
            </svg>

            {/* Quick-jump stage pills below path */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '0.55rem',
                marginTop: '1.5rem',
              }}
            >
              {PROCESS_STAGES.map((stage, i) => {
                const active = i === activeIndex;
                const col = WORLD_COLOR[stage.world];
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setActiveIndex(i)}
                    style={{
                      fontSize: '0.7rem',
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      padding: '0.38rem 0.78rem',
                      border: `1px solid ${active ? col : 'rgba(248,250,248,0.16)'}`,
                      background: active ? `${col}22` : 'transparent',
                      color: active ? '#fff' : 'rgba(248,250,248,0.6)',
                      transition: 'all 0.25s ease',
                    }}
                  >
                    {stage.step} {stage.title}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile clean vertical list */}
          <ol
            className="process-mobile-list"
            style={{
              listStyle: 'none',
              gap: '1.25rem',
              marginTop: '2rem',
            }}
          >
            {PROCESS_STAGES.map((stage) => {
              const color = WORLD_COLOR[stage.world];
              return (
                <li
                  key={stage.step}
                  className="process-mobile-item"
                  style={{
                    borderLeft: `2px solid ${color}`,
                    paddingLeft: '1rem',
                  }}
                >
                  <span style={{ fontSize: '0.7rem', letterSpacing: '0.2em', color, fontWeight: 600 }}>
                    {stage.step} · {stage.world}
                  </span>
                  <h3 className="font-display" style={{ fontSize: '1.4rem', color: '#fff', margin: '0.2rem 0' }}>
                    {stage.title}
                  </h3>
                  <p style={{ fontSize: '0.94rem', color: 'rgba(242, 240, 232, 0.8)' }}>
                    {stage.summary}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
