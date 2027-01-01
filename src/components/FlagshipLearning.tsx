import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FLAGSHIP_PROJECTS, type FlagshipProject } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const PROJECT = FLAGSHIP_PROJECTS.find((p) => p.id === 'gamified-learning')!;

/**
 * Directly echoes video 00:55–01:07:
 *   Exploded layered tiers drop & stack cleanly together on scroll
 *   like the layered patisserie cake assembling onto its pedestal!
 */
export function FlagshipLearning({ onOpen }: { onOpen: (p: FlagshipProject) => void }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const topTierRef = useRef<SVGGElement>(null);
  const midTierRef = useRef<SVGGElement>(null);
  const crownRef = useRef<SVGGElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 821px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: '+=135%',
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Tiers literally drop & assemble onto the quest pedestal on scroll!
      tl.fromTo(midTierRef.current, { y: -120, opacity: 0.25 }, { y: 0, opacity: 1, ease: 'bounce.out', duration: 0.35 }, 0.05)
        .fromTo(topTierRef.current, { y: -190, opacity: 0 }, { y: 0, opacity: 1, ease: 'bounce.out', duration: 0.35 }, 0.28)
        .fromTo(crownRef.current, { y: -140, scale: 0.6, opacity: 0, transformOrigin: '300px 140px' }, { y: 0, scale: 1, opacity: 1, ease: 'back.out(1.6)', duration: 0.3 }, 0.5)
        .fromTo(copyRef.current, { x: -42, opacity: 0 }, { x: 0, opacity: 1, duration: 0.38 }, 0.16);
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="learning"
      style={{ position: 'relative', backgroundColor: 'var(--paper-cream)', color: 'var(--ink)', overflow: 'hidden' }}
      aria-label="Flagship Project: Gamified Learning Platform"
    >
      <div
        ref={stageRef}
        style={{
          position: 'relative',
          minHeight: '100svh',
          display: 'flex',
          alignItems: 'center',
          backgroundColor: 'var(--paper-cream)',
          overflow: 'hidden',
          paddingBlock: '5.5rem',
        }}
      >
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: 'clamp(2rem, 6vw, 5rem)',
            alignItems: 'center',
          }}
        >
          <div ref={copyRef} style={{ maxWidth: '480px' }}>
            <p
              style={{
                fontSize: '0.74rem',
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--amber)',
                marginBottom: '0.7rem',
              }}
            >
              Featured Work · 03
            </p>
            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 4.3rem)',
                fontWeight: 700,
                lineHeight: 1.02,
                color: '#5B2214',
              }}
            >
              Gamified Learning <span style={{ fontStyle: 'italic', color: 'var(--amber)' }}>Platform</span>
            </h2>
            <p style={{ marginTop: '1.1rem', fontSize: '1.04rem', color: 'var(--ink-soft)' }}>
              {PROJECT.originalDescription}
            </p>
            <p style={{ marginTop: '0.75rem', fontSize: '0.92rem', color: 'var(--ink-muted)' }}>
              Every module stacks visibly like a milestone tower — unlocking quests, leaderboard
              ranks, and rewards as learners progress.
            </p>
            <div style={{ marginTop: '1.8rem', display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
              <button
                type="button"
                className="ink-link"
                style={{ color: 'var(--amber)' }}
                onClick={() => onOpen(PROJECT)}
              >
                Project notes
              </button>
              <a href="#archive" className="ink-link">
                Explore archive trail ↓
              </a>
            </div>
          </div>

          {/* Assembling Stacked Quest Tower Illustration */}
          <svg
            viewBox="0 0 600 500"
            style={{ width: '100%', maxWidth: '520px', marginInline: 'auto', overflow: 'visible' }}
            aria-label="Layered learning milestones stacking onto a pedestal"
          >
            {/* Pedestal Base */}
            <ellipse cx="300" cy="430" rx="145" ry="20" fill="#5B2214" stroke="#111111" strokeWidth="3.5" />
            <rect x="274" y="388" width="52" height="44" fill="#8C3B24" stroke="#111111" strokeWidth="3.5" />
            <ellipse cx="300" cy="382" rx="195" ry="30" fill="#FFFFFF" stroke="#111111" strokeWidth="3.5" />
            <ellipse cx="300" cy="382" rx="168" ry="20" fill="#8F1D2C" opacity="0.22" />

            {/* Tier 1: Foundation Lessons */}
            <g>
              <path d="M148 310 V372 C148 400 452 400 452 372 V310 Z" fill="#F2D7B6" stroke="#111111" strokeWidth="3.5" />
              <ellipse cx="300" cy="310" rx="152" ry="28" fill="#FFF7EB" stroke="#111111" strokeWidth="3.5" />
              {[190, 245, 300, 355, 410].map((cx) => (
                <ellipse key={cx} cx={cx} cy="346" rx="15" ry="20" fill="#D96B27" stroke="#111111" strokeWidth="2.2" opacity="0.88" />
              ))}
              <rect x="218" y="348" width="164" height="24" rx="12" fill="#FFF7EB" stroke="#111111" strokeWidth="2" />
              <text x="300" y="364" textAnchor="middle" fontSize="11.5" fontWeight="700" letterSpacing="1.6" fill="#5B2214">
                STAGE 01 · QUESTS
              </text>
            </g>

            {/* Tier 2: Drops & stacks on scroll */}
            <g ref={midTierRef}>
              <path d="M178 228 V288 C178 312 422 312 422 288 V228 Z" fill="#E8B87D" stroke="#111111" strokeWidth="3.5" />
              <ellipse cx="300" cy="228" rx="122" ry="24" fill="#FFFDF8" stroke="#111111" strokeWidth="3.5" />
              <text x="300" y="274" textAnchor="middle" fontSize="11.5" fontWeight="700" letterSpacing="1.8" fill="#5B2214">
                STAGE 02 · REWARDS
              </text>
            </g>

            {/* Tier 3: Drops & stacks on scroll */}
            <g ref={topTierRef}>
              <path d="M214 162 V208 C214 228 386 228 386 208 V162 Z" fill="#D96B27" stroke="#111111" strokeWidth="3.5" />
              <ellipse cx="300" cy="162" rx="86" ry="18" fill="#FDE6C4" stroke="#111111" strokeWidth="3.5" />
              <text x="300" y="198" textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="1.8" fill="#FFFFFF">
                LEADERBOARD
              </text>
            </g>

            {/* Star Burst Crown */}
            <g ref={crownRef}>
              <path
                d="M300 68 L314 106 L354 106 L322 128 L334 166 L300 144 L266 166 L278 128 L246 106 L286 106 Z"
                fill="#E84C3D"
                stroke="#111111"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <circle cx="242" cy="84" r="5" fill="#D96B27" />
              <circle cx="362" cy="78" r="6" fill="#E84C3D" />
              <circle cx="300" cy="40" r="4" fill="#111111" />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
