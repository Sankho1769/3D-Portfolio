import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { OWNER } from '../data/portfolio';
import { AmbientCanvas } from './AmbientCanvas';

gsap.registerPlugin(ScrollTrigger);

export function BeginningScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const portalFrameRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    // Desktop: SIGNATURE ZOOM-THROUGH-THE-FRAME PORTAL (inspired by reference video 01:08!)
    mm.add('(min-width: 821px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: '+=150%',
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Step 1: Starts inside a framed gallery window opening wide as you zoom straight through!
      tl.fromTo(
        portalFrameRef.current,
        {
          clipPath: 'inset(11% 22% 11% 22% round 2px)',
          scale: 0.94,
        },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          scale: 1,
          ease: 'power2.inOut',
          duration: 0.45,
        },
        0,
      )
        .fromTo(
          '.portal-mat-border',
          { opacity: 1, scale: 0.94 },
          { opacity: 0, scale: 1.55, ease: 'power2.in', duration: 0.42 },
          0,
        )
        .fromTo(
          bgRef.current,
          { scale: 1.24, yPercent: 4 },
          { scale: 1.04, yPercent: -3, ease: 'none', duration: 1 },
          0,
        )
        // Step 2: Narrative slides crisply in from left while beliefs cascade on right
        .fromTo(
          textRef.current,
          { x: -48, opacity: 0 },
          { x: 0, opacity: 1, ease: 'power3.out', duration: 0.34 },
          0.32,
        )
        .fromTo(
          '.begin-pillar',
          { y: 36, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.08, ease: 'power3.out', duration: 0.3 },
          0.42,
        )
        // Step 3: Subtle hold then zoom-through exit into Scene 03
        .to(
          pillarsRef.current,
          { y: -24, opacity: 0.85, ease: 'none', duration: 0.16 },
          0.84,
        );
    });

    mm.add('(max-width: 820px)', () => {
      gsap.from('.begin-pillar', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          once: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      style={{ position: 'relative', backgroundColor: '#0A1C13' }}
      aria-labelledby="about-heading"
    >
      <div
        ref={stageRef}
        className="scene"
        style={{
          minHeight: '100svh',
          display: 'flex',
          alignItems: 'center',
          paddingBlock: 'clamp(5.5rem, 10vh, 8rem)',
          backgroundColor: '#0A1C13',
        }}
      >
        {/* Expanding framed portal window containing the forest sanctuary */}
        <div
          ref={portalFrameRef}
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 0,
            overflow: 'hidden',
          }}
        >
          <picture>
            <source media="(max-width: 768px)" srcSet="/images/nature-story-forest-sm.webp" />
            <img
              ref={bgRef}
              src="/images/nature-story-forest.webp"
              alt="Deep sunlit forest sanctuary with mossy ancient trees and golden morning rays piercing mist"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center',
                willChange: 'transform',
              }}
              loading="lazy"
            />
          </picture>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(95deg, rgba(8, 22, 15, 0.9) 0%, rgba(12, 31, 21, 0.74) 48%, rgba(12, 31, 21, 0.3) 80%, rgba(8, 22, 15, 0.62) 100%)',
            }}
          />
          <AmbientCanvas variant="nature" count={26} />
        </div>

        {/* Crisp gallery picture frame bezel that scales past the viewport edge as you zoom in */}
        <div
          className="portal-mat-border"
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: '11% 22%',
            border: '2px solid rgba(220, 230, 214, 0.48)',
            boxShadow:
              '0 0 0 1px rgba(111, 155, 88, 0.35) inset, 0 36px 90px rgba(0, 0, 0, 0.55)',
            pointerEvents: 'none',
            zIndex: 1,
          }}
        >
          <span
            style={{
              position: 'absolute',
              bottom: '-28px',
              left: '50%',
              transform: 'translateX(-50%)',
              fontSize: '0.68rem',
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: 'rgba(220, 230, 214, 0.7)',
              whiteSpace: 'nowrap',
            }}
          >
            Enter · Scene 02
          </span>
        </div>

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
              gap: 'clamp(2.5rem, 6vw, 5.5rem)',
              alignItems: 'end',
            }}
          >
            <div ref={textRef} style={{ maxWidth: '640px' }}>
              <p className="kicker" style={{ color: 'var(--evo-leaf)', marginBottom: '1.1rem' }}>
                Scene 02 · The Beginning
              </p>
              <h2
                id="about-heading"
                className="display-title"
                style={{ fontSize: 'var(--text-scene)', color: 'var(--evo-paper)' }}
              >
                Craft rooted in <span className="display-italic">purpose,</span> built to endure.
              </h2>
              <p
                className="scene-lead"
                style={{ marginTop: '1.6rem', color: 'rgba(220, 230, 214, 0.92)' }}
              >
                I&apos;m {OWNER.name} ({OWNER.handle}) — a full-stack builder drawn to the space
                where engineering discipline meets human experience. This project reimagines my
                original interactive 3D Portfolio Room as a continuous visual narrative.
              </p>

              <div style={{ marginTop: '2.1rem' }}>
                <a
                  href={OWNER.legacyRoomUrl}
                  className="btn-ghost"
                  style={{ borderColor: 'rgba(111, 155, 88, 0.55)' }}
                >
                  Explore Original 3D Room
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>

            <div
              ref={pillarsRef}
              style={{
                display: 'grid',
                gap: '1.6rem',
                paddingTop: '1.5rem',
                borderTop: '1px solid rgba(220, 230, 214, 0.22)',
                maxWidth: '460px',
              }}
            >
              {[
                {
                  label: 'What We Believe',
                  body: 'Technology should feel as intuitive as a well-worn path — never noisy, never decorative for its own sake, always serving real human needs.',
                },
                {
                  label: 'Why This Work Exists',
                  body: 'Across healthcare, learning, personal safety, and developer tooling, the goal is turning tangled problems into clear, dependable digital products.',
                },
                {
                  label: 'What Motivates Us',
                  body: 'Curiosity, honest craft, and the steady evolution from first sketch to resilient systems that keep delivering value long after launch.',
                },
              ].map((item) => (
                <div key={item.label} className="begin-pillar">
                  <h3
                    style={{
                      fontSize: '0.72rem',
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      color: 'var(--evo-leaf)',
                      marginBottom: '0.45rem',
                    }}
                  >
                    {item.label}
                  </h3>
                  <p style={{ color: 'rgba(242, 240, 232, 0.88)', fontSize: '0.97rem' }}>
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
