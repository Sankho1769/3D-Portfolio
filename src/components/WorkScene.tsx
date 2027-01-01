import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Box } from 'lucide-react';
import {
  ARCHIVE_PROJECTS,
  FLAGSHIP_PROJECTS,
  OWNER,
  type ArchiveProject,
  type FlagshipProject,
} from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface WorkSceneProps {
  onSelectFlagship: (project: FlagshipProject) => void;
}

const ARCHIVE_FILTERS = ['All', 'Architecture', 'Mobile', 'Applied AI', 'Real-time Systems', 'Connected Systems'];

export function WorkScene({ onSelectFlagship }: WorkSceneProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState('All');
  const [activeArchive, setActiveArchive] = useState<ArchiveProject | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.flagship-band').forEach((band) => {
        const img = band.querySelector('img');
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.09, yPercent: -5 },
            {
              scale: 1.0,
              yPercent: 5,
              ease: 'none',
              scrollTrigger: {
                trigger: band,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.7,
              },
            },
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const filteredArchive =
    filter === 'All'
      ? ARCHIVE_PROJECTS
      : ARCHIVE_PROJECTS.filter((p) => p.category === filter);

  return (
    <section
      id="work"
      ref={sectionRef}
      style={{
        backgroundColor: 'var(--evo-abyss)',
        color: 'var(--evo-paper)',
        position: 'relative',
      }}
      aria-labelledby="work-heading"
    >
      {/* Chapter header */}
      <div
        className="container"
        style={{
          paddingTop: 'clamp(5.5rem, 11vh, 8.5rem)',
          paddingBottom: 'clamp(2.5rem, 5vh, 4rem)',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '2rem',
          }}
        >
          <div style={{ maxWidth: '680px' }}>
            <p className="kicker" style={{ color: 'var(--evo-cyan)', marginBottom: '1rem' }}>
              Scene 08 · Selected Work
            </p>
            <h2
              id="work-heading"
              className="display-title"
              style={{ fontSize: 'var(--text-scene)', color: 'var(--evo-white)' }}
            >
              Three centerpiece <span className="display-italic">worlds,</span> twelve more built.
            </h2>
          </div>
          <a
            href={OWNER.legacyRoomUrl}
            className="btn-ghost"
            style={{ borderColor: 'rgba(118, 220, 229, 0.45)', color: 'var(--evo-cyan)' }}
          >
            <Box size={15} />
            Enter Original 3D Room
          </a>
        </div>
      </div>

      {/* Three Individual Full-Bleed Visual Compositions (NOT rectangular card grids!) */}
      <div>
        {FLAGSHIP_PROJECTS.map((project, idx) => {
          const alignRight = idx % 2 === 1;
          return (
            <article
              key={project.id}
              className="flagship-band scene"
              style={{
                minHeight: 'clamp(540px, 78svh, 780px)',
                display: 'flex',
                alignItems: 'flex-end',
                borderTop: '1px solid rgba(248, 250, 248, 0.1)',
                paddingBlock: 'clamp(3.5rem, 8vh, 6rem)',
              }}
            >
              <picture>
                <source
                  media="(max-width: 768px)"
                  srcSet={project.image.replace('.webp', '-sm.webp')}
                />
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="scene-bg"
                  loading="lazy"
                />
              </picture>

              <div
                className="scene-veil"
                style={{
                  background: alignRight
                    ? 'linear-gradient(270deg, rgba(5, 16, 24, 0.92) 0%, rgba(5, 16, 24, 0.72) 48%, rgba(5, 16, 24, 0.22) 86%), linear-gradient(to top, rgba(5, 16, 24, 0.88) 0%, transparent 45%)'
                    : 'linear-gradient(90deg, rgba(5, 16, 24, 0.92) 0%, rgba(5, 16, 24, 0.72) 48%, rgba(5, 16, 24, 0.22) 86%), linear-gradient(to top, rgba(5, 16, 24, 0.88) 0%, transparent 45%)',
                }}
              />

              <div
                className="container"
                style={{
                  display: 'flex',
                  justifyContent: alignRight ? 'flex-end' : 'flex-start',
                }}
              >
                <div style={{ maxWidth: '580px' }}>
                  <p
                    className="kicker"
                    style={{ color: project.accent, marginBottom: '0.9rem' }}
                  >
                    Centerpiece {project.index} · {project.subtitle}
                  </p>
                  <h3
                    className="display-title"
                    style={{
                      fontSize: 'clamp(2rem, 4.4vw, 3.8rem)',
                      color: 'var(--evo-white)',
                      marginBottom: '1rem',
                    }}
                  >
                    {project.title}
                  </h3>
                  <p
                    style={{
                      color: 'rgba(242, 240, 232, 0.9)',
                      fontSize: '1.02rem',
                      lineHeight: 1.65,
                      marginBottom: '1.25rem',
                    }}
                  >
                    {project.problem}
                  </p>
                  <p
                    style={{
                      fontSize: '0.88rem',
                      color: 'rgba(220, 230, 214, 0.78)',
                      marginBottom: '1.9rem',
                      borderLeft: `2px solid ${project.accent}`,
                      paddingLeft: '0.95rem',
                    }}
                  >
                    <strong style={{ color: 'var(--evo-white)', fontWeight: 500 }}>
                      Delivered:
                    </strong>{' '}
                    {project.delivered}
                  </p>

                  <button
                    type="button"
                    className="btn-ghost"
                    style={{
                      borderColor: `${project.accent}aa`,
                      color: 'var(--evo-white)',
                    }}
                    onClick={() => onSelectFlagship(project)}
                  >
                    Open Case Study
                    <ArrowUpRight size={15} />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* 12 Additional Projects from the Original Repository — Editorial Ledger */}
      <div
        className="container"
        style={{
          paddingBlock: 'clamp(4.5rem, 9vh, 7.5rem)',
          borderTop: '1px solid rgba(118, 220, 229, 0.16)',
        }}
      >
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
            <p className="kicker" style={{ color: 'var(--evo-cyan)', marginBottom: '0.7rem' }}>
              Project Archive · From the 3D Room
            </p>
            <h3
              className="display-title"
              style={{ fontSize: 'var(--text-subscene)', color: 'var(--evo-white)' }}
            >
              Twelve more <span className="display-italic">builds &amp; explorations.</span>
            </h3>
          </div>

          <div
            role="tablist"
            aria-label="Filter archive projects"
            style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}
          >
            {ARCHIVE_FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(cat);
                    setActiveArchive(null);
                  }}
                  style={{
                    fontSize: '0.72rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    padding: '0.42rem 0.85rem',
                    border: `1px solid ${active ? 'var(--evo-cyan)' : 'rgba(248,250,248,0.18)'}`,
                    background: active ? 'rgba(118, 220, 229, 0.14)' : 'transparent',
                    color: active ? 'var(--evo-cyan)' : 'rgba(248, 250, 248, 0.72)',
                    transition: 'all 0.25s ease',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="hairline-top">
          {filteredArchive.map((item) => {
            const expanded = activeArchive?.id === item.id;
            return (
              <div key={item.id} className="hairline-bottom" style={{ borderColor: 'rgba(248,250,248,0.1)' }}>
                <button
                  type="button"
                  onClick={() => setActiveArchive(expanded ? null : item)}
                  aria-expanded={expanded}
                  className="archive-row"
                >
                  <span style={{ fontSize: '0.74rem', color: 'rgba(248,250,248,0.45)', fontVariantNumeric: 'tabular-nums' }}>
                    {item.index}
                  </span>
                  <span
                    className="font-display"
                    style={{ fontSize: 'clamp(1.1rem, 1.8vw, 1.35rem)', color: 'var(--evo-white)' }}
                  >
                    {item.title}
                  </span>
                  <span
                    className="archive-row-cat"
                    style={{
                      fontSize: '0.74rem',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: item.accent,
                    }}
                  >
                    {item.category}
                  </span>
                  <ArrowUpRight
                    size={16}
                    style={{
                      opacity: 0.65,
                      transform: expanded ? 'rotate(90deg)' : 'rotate(0deg)',
                      transition: 'transform 0.25s ease',
                    }}
                  />
                </button>
                {expanded && <p className="archive-desc">{item.description}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
