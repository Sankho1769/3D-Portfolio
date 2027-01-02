import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShieldCheck, Trophy } from 'lucide-react';
import { CERTIFICATIONS, HACKATHONS } from '../data/portfolio';
import { SketchParticles } from './SketchParticles';

gsap.registerPlugin(ScrollTrigger);

// Path tracing RIGHT along the etched arched stone bridge into safe visible summit bounds
const RUN_PATH =
  'M 758 665 Q 880 568 1005 512 Q 1125 462 1185 385 Q 1218 338 1228 292';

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
          end: '+=270%',
          pin: true,
          scrub: 0.55,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: () => {
            const p = proxy.p;
            const pt = pathEl.getPointAtLength(p * totalLen);
            runnerEl.setAttribute('transform', `translate(${pt.x}, ${pt.y})`);

            const summit = p >= 0.76;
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
      style={{ position: 'relative', backgroundColor: 'var(--evolution-paper)', overflow: 'hidden' }}
      aria-labelledby="awards-heading"
    >
      <div
        ref={stageRef}
        style={{
          position: 'relative',
          minHeight: '100svh',
          backgroundColor: 'var(--evolution-paper)',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
        }}
      >
        <SketchParticles variant="embers" count={14} />

        {/* Full-bleed hand-etched monochrome mountain & arched stone bridge plate */}
        <picture className="scene-picture">
          <source media="(max-width: 768px)" srcSet="/images/ink-mountain-ascent-sm.webp" />
          <img
            src="/images/ink-mountain-ascent.webp"
            alt="Monochrome woodblock etching of towering mountains and an arched stone bridge climbing toward a summit pavilion"
          />
        </picture>

        {/* Animated Silhouette Traveler crossing the etched arched stone bridge */}
        <svg
          viewBox="0 0 1440 810"
          preserveAspectRatio="xMidYMid slice"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 2 }}
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="vermilionAura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#D7433B" stopOpacity="0.88" />
              <stop offset="48%" stopColor="#D7433B" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#D7433B" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Invisible exact bridge guide path */}
          <path ref={trailRef} d={RUN_PATH} fill="none" stroke="#D7433B" strokeWidth="2" strokeDasharray="6 8" opacity="0.55" />

          {/* Articulated Silhouette Traveler with fluttering vermilion scarf & glowing lantern / summit trophy */}
          <g ref={runnerRef} transform="translate(758, 665)">
            <circle cx={reachedSummit ? 0 : 22} cy={reachedSummit ? -96 : -40} r={reachedSummit ? 74 : 40} fill="url(#vermilionAura)" />
            <path className="scarf-flutter" d="M-4 -48 Q-30 -56 -52 -42 Q-30 -34 -6 -42 Z" fill="#D7433B" />
            <line
              className={reachedSummit ? undefined : 'runner-leg-a'}
              x1="0"
              y1="-22"
              x2={reachedSummit ? -9 : -12}
              y2="0"
              stroke="#171717"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <line
              className={reachedSummit ? undefined : 'runner-leg-b'}
              x1="0"
              y1="-22"
              x2={reachedSummit ? 9 : 12}
              y2="0"
              stroke="#171717"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path d="M-8 -44 L8 -44 L10 -20 L-10 -20 Z" fill="#171717" />
            <circle cx="0" cy="-54" r="7" fill="#171717" />
            <polygon points="-16,-56 0,-68 16,-56" fill="#171717" />

            {reachedSummit ? (
              <g className="trophy-pulse">
                <line x1="-8" y1="-44" x2="-15" y2="-82" stroke="#171717" strokeWidth="5.5" strokeLinecap="round" />
                <line x1="8" y1="-44" x2="15" y2="-82" stroke="#171717" strokeWidth="5.5" strokeLinecap="round" />
                {/* Large unmistakable glowing vermilion summit trophy */}
                <path d="M-22 -124 H22 L14 -88 H-14 Z" fill="#D7433B" stroke="#171717" strokeWidth="2.8" />
                <path d="M-22 -118 C-34 -116 -34 -96 -16 -96" fill="none" stroke="#171717" strokeWidth="2.5" />
                <path d="M22 -118 C34 -116 34 -96 16 -96" fill="none" stroke="#171717" strokeWidth="2.5" />
                <rect x="-5" y="-88" width="10" height="10" fill="#171717" />
                <rect x="-14" y="-79" width="28" height="6" fill="#171717" />
              </g>
            ) : (
              <g>
                <line x1="7" y1="-42" x2="24" y2="-36" stroke="#171717" strokeWidth="4.5" strokeLinecap="round" />
                <circle cx="25" cy="-36" r="7" fill="#D7433B" stroke="#F4EFE5" strokeWidth="2" />
              </g>
            )}
          </g>
        </svg>

        {/* Left-side Skewed Woodblock Award Plaques over spacious ivory left half */}
        <div className="container desktop-only" style={{ position: 'relative', zIndex: 3 }}>
          <div style={{ maxWidth: '410px' }}>
            <p
              style={{
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--evolution-crimson)',
                marginBottom: '0.65rem',
              }}
            >
              Sketching Process · {activeIdx + 1} / {HACKATHONS.length}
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
                Drawing Stage 0{activeIdx + 1}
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
                    border: '2px solid #171717',
                    background: i === activeIdx ? '#D7433B' : '#FFFFFF',
                    color: i === activeIdx ? '#FFFFFF' : '#171717',
                  }}
                >
                  0{i + 1}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile & small-tablet stacked plaques with etched mountain art preview */}
        <div className="container mobile-only" style={{ position: 'relative', zIndex: 3, paddingBlock: '5rem' }}>
          <div className="mobile-art-strip">
            <img src="/images/ink-mountain-ascent-sm.webp" alt="Ink etching of mountain peaks and stone arched bridge" loading="lazy" />
          </div>
          <h2 className="font-display" style={{ fontSize: '2.35rem', fontWeight: 700, marginBottom: '1.25rem' }}>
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

      {/* Expandable 12 Mediums & Studio Tools Bar */}
      <div
        style={{
          background: '#171717',
          color: '#F4EFE5',
          paddingBlock: '2.75rem',
          borderTop: '3px solid #D7433B',
        }}
      >
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <ShieldCheck size={22} color="#D7433B" />
              <span className="font-display" style={{ fontSize: '1.5rem', fontWeight: 600 }}>
                12 Sketching Tools &amp; Techniques
              </span>
            </div>
            <button
              type="button"
              onClick={() => setShowCerts((v) => !v)}
              style={{
                padding: '0.55rem 1.2rem',
                border: '2px solid #F4EFE5',
                fontSize: '0.8rem',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                background: showCerts ? '#D7433B' : 'transparent',
                color: '#FFFFFF',
              }}
            >
              {showCerts ? 'Hide Tools' : 'Explore All 12 Tools'}
            </button>
          </div>

          {showCerts && (
            <div
              style={{
                marginTop: '2rem',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 240px), 1fr))',
                gap: '0.85rem 1.75rem',
                borderTop: '1px solid rgba(244,239,229,0.16)',
                paddingTop: '1.5rem',
              }}
            >
              {CERTIFICATIONS.map((c) => (
                <div key={c.title} style={{ paddingBlock: '0.55rem', borderBottom: '1px solid rgba(244,239,229,0.1)' }}>
                  <p style={{ fontWeight: 600, fontSize: '0.96rem' }}>{c.title}</p>
                  <p style={{ fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#E9B2A9' }}>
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
