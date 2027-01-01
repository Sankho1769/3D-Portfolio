import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { OWNER } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export function BeginningScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        yPercent: 10,
        scale: 1.06,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6,
        },
      });

      gsap.from('.begin-reveal', {
        y: 34,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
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
      id="about"
      ref={sectionRef}
      className="scene"
      style={{
        minHeight: '96svh',
        display: 'flex',
        alignItems: 'center',
        paddingBlock: 'clamp(5.5rem, 11vh, 9rem)',
        backgroundColor: 'var(--evo-forest-deep)',
      }}
      aria-labelledby="about-heading"
    >
      <picture>
        <source media="(max-width: 768px)" srcSet="/images/nature-story-forest-sm.webp" />
        <img
          ref={bgRef}
          src="/images/nature-story-forest.webp"
          alt="Deep sunlit forest sanctuary with mossy ancient trees and golden morning rays piercing mist"
          className="scene-bg"
          loading="lazy"
        />
      </picture>

      <div
        className="scene-veil"
        style={{
          background:
            'linear-gradient(95deg, rgba(8, 22, 15, 0.92) 0%, rgba(12, 31, 21, 0.78) 46%, rgba(12, 31, 21, 0.28) 78%, rgba(8, 22, 15, 0.56) 100%), linear-gradient(to bottom, rgba(13, 35, 25, 0.98) 0%, transparent 18%, transparent 82%, rgba(13, 35, 25, 0.98) 100%)',
        }}
      />

      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: 'clamp(2.5rem, 6vw, 5.5rem)',
            alignItems: 'end',
          }}
        >
          <div style={{ maxWidth: '640px' }}>
            <p className="kicker begin-reveal" style={{ color: 'var(--evo-leaf)', marginBottom: '1.1rem' }}>
              Scene 02 · The Beginning
            </p>
            <h2
              id="about-heading"
              className="display-title begin-reveal"
              style={{ fontSize: 'var(--text-scene)', color: 'var(--evo-paper)' }}
            >
              Craft rooted in <span className="display-italic">purpose,</span> built to endure.
            </h2>
            <p
              className="scene-lead begin-reveal"
              style={{ marginTop: '1.6rem', color: 'rgba(220, 230, 214, 0.9)' }}
            >
              I&apos;m {OWNER.name} ({OWNER.handle}) — a full-stack builder drawn to the space
              where engineering discipline meets human experience. This project reimagines my
              original interactive 3D Portfolio Room as a continuous visual narrative.
            </p>

            <div className="begin-reveal" style={{ marginTop: '2.1rem' }}>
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
            className="begin-reveal"
            style={{
              display: 'grid',
              gap: '1.75rem',
              paddingTop: '1.5rem',
              borderTop: '1px solid rgba(220, 230, 214, 0.2)',
              maxWidth: '460px',
            }}
          >
            <div>
              <h3
                style={{
                  fontSize: '0.72rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--evo-leaf)',
                  marginBottom: '0.45rem',
                }}
              >
                What We Believe
              </h3>
              <p style={{ color: 'rgba(242, 240, 232, 0.86)', fontSize: '0.98rem' }}>
                Technology should feel as intuitive as a well-worn path — never noisy, never
                decorative for its own sake, always serving real human needs.
              </p>
            </div>
            <div>
              <h3
                style={{
                  fontSize: '0.72rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--evo-leaf)',
                  marginBottom: '0.45rem',
                }}
              >
                Why This Work Exists
              </h3>
              <p style={{ color: 'rgba(242, 240, 232, 0.86)', fontSize: '0.98rem' }}>
                Across healthcare, learning, personal safety, and developer tooling, the goal is
                turning tangled problems into clear, dependable digital products.
              </p>
            </div>
            <div>
              <h3
                style={{
                  fontSize: '0.72rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--evo-leaf)',
                  marginBottom: '0.45rem',
                }}
              >
                What Motivates Us
              </h3>
              <p style={{ color: 'rgba(242, 240, 232, 0.86)', fontSize: '0.98rem' }}>
                Curiosity, honest craft, and the steady evolution from first sketch to resilient
                systems that keep delivering value long after launch.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
