import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AmbientCanvas } from './AmbientCanvas';

gsap.registerPlugin(ScrollTrigger);

const CITY_PILLARS = [
  {
    index: '01',
    label: 'The Challenges',
    title: 'Turning ambiguity into structure',
    body: 'Growing products often stall under fragmented interfaces, brittle legacy architecture, or disconnected user flows that make simple tasks feel hard.',
  },
  {
    index: '02',
    label: 'The Solutions',
    title: 'Engineering with architectural intent',
    body: 'From responsive web platforms and cross-platform mobile apps to clean APIs, databases, and interactive 3D showcases — every layer is built to work together.',
  },
  {
    index: '03',
    label: 'What Clients Gain',
    title: 'Clarity, speed, and ownership',
    body: 'Thoughtful systems reduce friction for users today while remaining clean, adaptable, and straightforward to evolve tomorrow.',
  },
];

export function CityScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        yPercent: 12,
        scale: 1.07,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6,
        },
      });

      gsap.from('.city-reveal', {
        y: 30,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 68%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="city"
      ref={sectionRef}
      className="scene"
      style={{
        minHeight: '96svh',
        display: 'flex',
        alignItems: 'center',
        paddingBlock: 'clamp(5.5rem, 11vh, 9rem)',
        backgroundColor: 'var(--evo-graphite-deep)',
      }}
      aria-labelledby="city-heading"
    >
      <picture>
        <source media="(max-width: 768px)" srcSet="/images/city-world-hero-sm.webp" />
        <img
          ref={bgRef}
          src="/images/city-world-hero.webp"
          alt="Warm golden-hour modern city skyline with an arched concrete bridge reflecting across a curving river"
          className="scene-bg"
          loading="lazy"
        />
      </picture>

      <div
        className="scene-veil"
        style={{
          background:
            'linear-gradient(180deg, rgba(24, 24, 27, 0.88) 0%, rgba(30, 32, 36, 0.56) 36%, rgba(24, 24, 26, 0.78) 76%, rgba(26, 28, 32, 0.98) 100%)',
        }}
      />
      <AmbientCanvas variant="city" count={26} />

      <div className="container">
        <div style={{ maxWidth: '720px' }}>
          <p className="kicker city-reveal" style={{ color: 'var(--evo-amber-glow)', marginBottom: '1.1rem' }}>
            Scene 04 · The City World
          </p>
          <h2
            id="city-heading"
            className="display-title city-reveal"
            style={{
              fontSize: 'var(--text-scene)',
              color: 'var(--evo-paper)',
              textShadow: '0 6px 28px rgba(0,0,0,0.45)',
            }}
          >
            Where ambition takes <span className="display-italic">architectural</span> form.
          </h2>
          <p
            className="scene-lead city-reveal"
            style={{
              marginTop: '1.4rem',
              color: 'rgba(242, 240, 232, 0.9)',
            }}
          >
            Civilisation builds bridges over hard terrain. In software, the same principle applies:
            planning clearly, designing with restraint, and executing foundations strong enough to
            carry real people.
          </p>
        </div>

        <div
          style={{
            marginTop: 'clamp(3rem, 7vh, 5rem)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: 'clamp(2rem, 4vw, 3.5rem)',
            borderTop: '1px solid rgba(212, 154, 90, 0.35)',
            paddingTop: '2.25rem',
          }}
        >
          {CITY_PILLARS.map((pillar) => (
            <div key={pillar.index} className="city-reveal">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  marginBottom: '0.75rem',
                  fontSize: '0.7rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--evo-amber-glow)',
                }}
              >
                <span>{pillar.label}</span>
                <span style={{ opacity: 0.7 }}>{pillar.index}</span>
              </div>
              <h3
                className="font-display"
                style={{
                  fontSize: 'clamp(1.3rem, 2vw, 1.65rem)',
                  fontWeight: 500,
                  lineHeight: 1.25,
                  color: 'var(--evo-white)',
                  marginBottom: '0.75rem',
                }}
              >
                {pillar.title}
              </h3>
              <p style={{ color: 'rgba(242, 240, 232, 0.84)', fontSize: '0.96rem', lineHeight: 1.65 }}>
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
