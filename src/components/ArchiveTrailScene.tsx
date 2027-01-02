import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { ARCHIVE_PROJECTS, OWNER, type ArchiveProject } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const FILTERS = ['All', 'Ink Sketch', 'Graphite', 'Charcoal', 'Architecture', 'Botanical', 'Landscape'];

export function ArchiveTrailScene({ onOpen }: { onOpen: (p: ArchiveProject) => void }) {
  const [filter, setFilter] = useState('All');
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.archive-card-anim', {
        y: 26,
        opacity: 0,
        duration: 0.6,
        stagger: 0.05,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.archive-cards-grid',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const items =
    filter === 'All'
      ? ARCHIVE_PROJECTS
      : ARCHIVE_PROJECTS.filter((p) => p.category === filter);

  return (
    <section
      id="archive"
      ref={sectionRef}
      style={{
        position: 'relative',
        zIndex: 2,
        isolation: 'isolate',
        backgroundColor: 'var(--paper-sage)',
        overflow: 'hidden',
        paddingBlock: 'clamp(5rem, 10vh, 8rem)',
      }}
      aria-labelledby="archive-heading"
    >
      {/* Cohesive misty sage-paper woodblock etching backdrop */}
      <picture className="scene-picture">
        <source media="(max-width: 768px)" srcSet="/images/ink-archive-hills-sm.webp" />
        <img
          src="/images/ink-archive-hills.webp"
          alt=""
          aria-hidden="true"
        />
      </picture>

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '1.5rem',
            marginBottom: '2.5rem',
          }}
        >
          <div>
            <p
              style={{
                fontSize: '0.74rem',
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--sage)',
                marginBottom: '0.5rem',
              }}
            >
              Sketchbook Archive · Curated Studies
            </p>
            <h2
              id="archive-heading"
              className="font-display"
              style={{ fontSize: 'clamp(2.2rem, 4.4vw, 3.6rem)', fontWeight: 700, color: '#14241B' }}
            >
              Selected <span style={{ fontStyle: 'italic', color: 'var(--sage)' }}>sketches.</span>
            </h2>
          </div>

          <a
            href={OWNER.legacyRoomUrl}
            className="ink-link"
            style={{ color: '#14241B' }}
          >
            Enter 3D Gallery Room <ArrowUpRight size={14} />
          </a>
        </div>

        {/* Clean Filter Pills (horizontally swipeable on narrow screens) */}
        <div role="tablist" aria-label="Filter sketches" className="archive-filter-bar">
          {FILTERS.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat)}
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  padding: '0.45rem 0.95rem',
                  border: '2px solid #14241B',
                  background: active ? '#14241B' : '#FFFFFF',
                  color: active ? '#FFFFFF' : '#14241B',
                  boxShadow: active ? 'none' : '3px 3px 0 #14241B',
                  transition: 'all 0.2s ease',
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Crisp Framed Ink Project Plaques */}
        <div className="archive-cards-grid">
          {items.map((proj) => (
            <button
              key={proj.id}
              type="button"
              className="archive-card-anim"
              onClick={() => onOpen(proj)}
              style={{
                background: 'rgba(255, 255, 255, 0.94)',
                border: '2px solid #14241B',
                boxShadow: '5px 5px 0 #14241B',
                padding: '1.35rem',
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.55rem',
                transition: 'transform 0.22s var(--ease-ink), box-shadow 0.22s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translate(-2px, -2px)';
                e.currentTarget.style.boxShadow = '7px 7px 0 #E84C3D';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translate(0, 0)';
                e.currentTarget.style.boxShadow = '5px 5px 0 #14241B';
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--sage)' }}>
                <span>{proj.category}</span>
                <span style={{ color: '#142414', opacity: 0.45 }}>{proj.index}</span>
              </div>
              <h3 className="font-display" style={{ fontSize: '1.35rem', fontWeight: 700, color: '#111111' }}>
                {proj.title}
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--ink-muted)', lineHeight: 1.5 }}>
                {proj.description}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
