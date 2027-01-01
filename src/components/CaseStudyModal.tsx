import { useEffect } from 'react';
import { X, ArrowUpRight, Info } from 'lucide-react';
import { OWNER, type FlagshipProject } from '../data/portfolio';

interface CaseStudyModalProps {
  project: FlagshipProject | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="case-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="case-sheet">
        <div style={{ position: 'relative', aspectRatio: '16 / 8', maxHeight: '400px', width: '100%', overflow: 'hidden' }}>
          <img
            src={project.image}
            alt={project.imageAlt}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, #0B1B22 0%, rgba(11, 27, 34, 0.25) 55%, rgba(5, 16, 22, 0.45) 100%)',
            }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            style={{
              position: 'absolute',
              top: '1.2rem',
              right: '1.2rem',
              width: '44px',
              height: '44px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(5, 16, 22, 0.72)',
              border: '1px solid rgba(248, 250, 248, 0.28)',
              color: '#fff',
            }}
          >
            <X size={20} />
          </button>

          <div
            style={{
              position: 'absolute',
              bottom: '1.5rem',
              left: 'clamp(1.25rem, 4vw, 3rem)',
              right: 'clamp(1.25rem, 4vw, 3rem)',
            }}
          >
            <p className="kicker" style={{ color: project.accent, marginBottom: '0.5rem' }}>
              Case Study {project.index} · {project.subtitle}
            </p>
            <h2
              id="case-modal-title"
              className="display-title"
              style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3.2rem)', color: 'var(--evo-white)' }}
            >
              {project.title}
            </h2>
          </div>
        </div>

        <div style={{ padding: 'clamp(1.75rem, 4vw, 3rem)' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
              gap: '2rem',
              marginBottom: '2.25rem',
            }}
          >
            <div>
              <h3 style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: project.accent, marginBottom: '0.55rem' }}>
                Problem Being Solved
              </h3>
              <p style={{ color: 'rgba(242, 240, 232, 0.88)' }}>{project.problem}</p>
            </div>
            <div>
              <h3 style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: project.accent, marginBottom: '0.55rem' }}>
                Approach Taken
              </h3>
              <p style={{ color: 'rgba(242, 240, 232, 0.88)' }}>{project.approach}</p>
            </div>
            <div>
              <h3 style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: project.accent, marginBottom: '0.55rem' }}>
                What Was Delivered
              </h3>
              <p style={{ color: 'rgba(242, 240, 232, 0.88)' }}>{project.delivered}</p>
            </div>
          </div>

          <div
            style={{
              padding: '1.25rem',
              background: 'rgba(248, 250, 248, 0.04)',
              borderLeft: `2px solid ${project.accent}`,
              marginBottom: '2rem',
              display: 'flex',
              gap: '0.85rem',
              alignItems: 'flex-start',
            }}
          >
            <Info size={18} style={{ color: project.accent, flexShrink: 0, marginTop: '2px' }} />
            <div style={{ fontSize: '0.9rem', color: 'rgba(220, 230, 214, 0.84)' }}>
              <strong style={{ color: 'var(--evo-white)', fontWeight: 500 }}>Verified Status:</strong>{' '}
              {project.outcome} {project.originalNote}
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '2.25rem' }}>
            {project.capabilities.map((cap) => (
              <span
                key={cap}
                style={{
                  fontSize: '0.72rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  padding: '0.36rem 0.78rem',
                  border: '1px solid rgba(248, 250, 248, 0.2)',
                  color: 'rgba(248, 250, 248, 0.86)',
                }}
              >
                {cap}
              </span>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.9rem', alignItems: 'center' }}>
            <a href={OWNER.legacyRoomUrl} className="btn-cyan">
              View in Original 3D Room
              <ArrowUpRight size={15} />
            </a>
            <a href="#contact" className="btn-ghost" onClick={onClose}>
              Ask About This Project
            </a>
            <button type="button" className="btn-ghost" onClick={onClose} style={{ marginLeft: 'auto' }}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
