import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STAGES } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const WORLD_COLOR = {
  nature: '#6F9B58',
  city: '#D49A5A',
  smart: '#76DCE5',
} as const;

export function ProcessScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        const len = lineRef.current.getTotalLength();
        gsap.set(lineRef.current, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(lineRef.current, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            end: 'bottom 70%',
            scrub: 0.7,
          },
        });
      }

      gsap.from('.process-node', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 62%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="scene"
      style={{
        paddingBlock: 'clamp(5.5rem, 11vh, 9.5rem)',
        background:
          'linear-gradient(180deg, #181B20 0%, #162228 50%, #12212B 100%)',
        color: 'var(--evo-paper)',
      }}
      aria-labelledby="process-heading"
    >
      <div className="container" style={{ position: 'relative' }}>
        <div style={{ maxWidth: '680px', marginBottom: 'clamp(3rem, 6vh, 4.5rem)' }}>
          <p className="kicker" style={{ color: 'var(--evo-concrete)', marginBottom: '1rem' }}>
            Scene 06 · Our Process
          </p>
          <h2
            id="process-heading"
            className="display-title"
            style={{ fontSize: 'var(--text-scene)', color: 'var(--evo-white)' }}
          >
            From raw terrain to <span className="display-italic">living</span> systems.
          </h2>
          <p className="scene-lead" style={{ marginTop: '1.25rem', color: 'rgba(242, 240, 232, 0.8)' }}>
            Seven clear stages guiding every project smoothly from nature&apos;s discovery, through
            architectural execution, into continuous intelligent improvement.
          </p>
        </div>

        {/* Continuous horizontal scroll-drawn SVG path (desktop) */}
        <div style={{ position: 'relative' }}>
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            className="process-svg-rail"
            style={{
              width: '100%',
              height: '92px',
              display: 'block',
              marginBottom: '1rem',
              overflow: 'visible',
            }}
          >
            <defs>
              <linearGradient id="evoPathGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#6F9B58" />
                <stop offset="48%" stopColor="#D49A5A" />
                <stop offset="100%" stopColor="#76DCE5" />
              </linearGradient>
            </defs>
            {/* Subtle base rail */}
            <path
              d="M 10 80 C 200 15, 360 105, 580 55 C 800 5, 960 95, 1190 30"
              fill="none"
              stroke="rgba(248, 250, 248, 0.14)"
              strokeWidth="2"
              strokeDasharray="6 8"
            />
            {/* Animated scroll-drawn evolution path */}
            <path
              ref={lineRef}
              d="M 10 80 C 200 15, 360 105, 580 55 C 800 5, 960 95, 1190 30"
              fill="none"
              stroke="url(#evoPathGrad)"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </svg>

          <ol
            style={{
              listStyle: 'none',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
              gap: 'clamp(1.75rem, 3vw, 2.5rem) clamp(1.5rem, 2.5vw, 2.2rem)',
            }}
          >
            {PROCESS_STAGES.map((stage) => {
              const color = WORLD_COLOR[stage.world];
              return (
                <li
                  key={stage.step}
                  className="process-node"
                  style={{
                    borderTop: `1px solid ${color}55`,
                    paddingTop: '1.25rem',
                    position: 'relative',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '0.7rem',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '0.72rem',
                        letterSpacing: '0.2em',
                        color,
                        fontWeight: 600,
                      }}
                    >
                      {stage.step}
                    </span>
                    <span
                      style={{
                        width: '7px',
                        height: '7px',
                        borderRadius: '50%',
                        backgroundColor: color,
                        boxShadow: `0 0 10px ${color}`,
                      }}
                      aria-hidden="true"
                    />
                  </div>
                  <h3
                    className="font-display"
                    style={{
                      fontSize: 'clamp(1.4rem, 2.2vw, 1.75rem)',
                      fontWeight: 500,
                      color: 'var(--evo-white)',
                      marginBottom: '0.55rem',
                    }}
                  >
                    {stage.title}
                  </h3>
                  <p style={{ fontSize: '0.94rem', color: 'rgba(242, 240, 232, 0.78)', lineHeight: 1.6 }}>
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
