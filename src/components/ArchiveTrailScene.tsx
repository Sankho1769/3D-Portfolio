import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ARCHIVE_PROJECTS, OWNER, type ArchiveProject } from '../data/portfolio';

const FILTERS = ['All', 'Architecture', 'Mobile', 'Applied AI', 'Real-time Systems', 'Connected Systems'];

export function ArchiveTrailScene({ onOpen }: { onOpen: (p: ArchiveProject) => void }) {
  const [filter, setFilter] = useState('All');

  const items =
    filter === 'All'
      ? ARCHIVE_PROJECTS
      : ARCHIVE_PROJECTS.filter((p) => p.category === filter);

  return (
    <section
      id="archive"
      style={{
        position: 'relative',
        backgroundColor: 'var(--paper-sage)',
        overflow: 'hidden',
        paddingBlock: 'clamp(5rem, 10vh, 8rem)',
      }}
      aria-labelledby="archive-heading"
    >
      {/* Rolling sage watercolor-ink hills & curved winding path (echoes video 01:14–01:22!) */}
      <svg
        viewBox="0 0 1440 700"
        preserveAspectRatio="xMidYMax slice"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
        aria-hidden="true"
      >
        <circle cx="1120" cy="145" r="78" fill="#E89D4A" opacity="0.58" />
        <path d="M0 320 Q340 200 720 290 T1440 240 V700 H0 Z" fill="#D5E3D8" />
        <path d="M0 410 Q420 310 860 400 T1440 350 V700 H0 Z" fill="#B8CEBC" />
        <path d="M0 520 Q380 450 780 535 T1440 485 V700 H0 Z" fill="#9BB9A2" />
        {/* Winding dirt path */}
        <path
          d="M520 700 C560 580 760 520 710 420 C670 350 780 300 840 260"
          fill="none"
          stroke="#EAD8B8"
          strokeWidth="62"
          strokeLinecap="round"
          opacity="0.72"
        />
        {/* Minimalist ink trees along hillside */}
        {[
          { x: 110, y: 370, s: 1.0 },
          { x: 195, y: 395, s: 0.8 },
          { x: 1240, y: 360, s: 1.05 },
          { x: 1320, y: 395, s: 0.78 },
        ].map((t, i) => (
          <g key={i} transform={`translate(${t.x}, ${t.y}) scale(${t.s})`}>
            <rect x="-4" y="0" width="8" height="44" fill="#3C322A" />
            <circle cx="0" cy="-16" r="28" fill="#466F55" stroke="#1E3125" strokeWidth="2.5" />
          </g>
        ))}
      </svg>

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
              Project Trail · From the Original 3D Room
            </p>
            <h2
              id="archive-heading"
              className="font-display"
              style={{ fontSize: 'clamp(2.2rem, 4.4vw, 3.6rem)', fontWeight: 700, color: '#14241B' }}
            >
              Twelve more <span style={{ fontStyle: 'italic', color: 'var(--sage)' }}>builds.</span>
            </h2>
          </div>

          <a
            href={OWNER.legacyRoomUrl}
            className="ink-link"
            style={{ color: '#14241B' }}
          >
            Walk the original 3D Room <ArrowUpRight size={14} />
          </a>
        </div>

        {/* Clean Filter Pills */}
        <div role="tablist" aria-label="Filter projects" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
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
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))',
            gap: '1.35rem',
          }}
        >
          {items.map((proj) => (
            <button
              key={proj.id}
              type="button"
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
