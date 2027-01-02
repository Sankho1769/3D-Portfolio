import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { OWNER, type ArchiveProject, type FlagshipProject } from '../data/portfolio';

export type ModalProject =
  | { kind: 'flagship'; data: FlagshipProject }
  | { kind: 'archive'; data: ArchiveProject };

interface ProjectNoteModalProps {
  item: ModalProject | null;
  onClose: () => void;
}

export function ProjectNoteModal({ item, onClose }: ProjectNoteModalProps) {
  useEffect(() => {
    if (!item) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="ink-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-note-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="ink-modal">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project notes"
          style={{
            position: 'absolute',
            top: '1.1rem',
            right: '1.1rem',
            width: '40px',
            height: '40px',
            border: '2px solid #111',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <X size={18} />
        </button>

        {item.kind === 'flagship' ? (
          <>
            <p style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--coral)', marginBottom: '0.4rem' }}>
              Series Notes · {item.data.subtitle}
            </p>
            <h2 id="project-note-title" className="font-display" style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.8rem)', fontWeight: 700, marginBottom: '1.25rem' }}>
              {item.data.title}
            </h2>
            <div style={{ display: 'grid', gap: '1.1rem', marginBottom: '1.6rem' }}>
              <div>
                <h3 style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#555' }}>Inspiration</h3>
                <p style={{ color: 'var(--ink-soft)', marginTop: '0.2rem' }}>{item.data.problem}</p>
              </div>
              <div>
                <h3 style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#555' }}>Technique</h3>
                <p style={{ color: 'var(--ink-soft)', marginTop: '0.2rem' }}>{item.data.approach}</p>
              </div>
              <div>
                <h3 style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#555' }}>The Piece</h3>
                <p style={{ color: 'var(--ink-soft)', marginTop: '0.2rem' }}>{item.data.delivered}</p>
              </div>
              <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', padding: '0.75rem 1rem', background: 'rgba(18,18,18,0.05)', borderLeft: '3px solid var(--coral)' }}>
                {item.data.originalNote}
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.6rem' }}>
              {item.data.capabilities.map((cap) => (
                <span key={cap} style={{ fontSize: '0.72rem', fontWeight: 700, padding: '0.28rem 0.65rem', border: '1.5px solid #111' }}>
                  {cap}
                </span>
              ))}
            </div>
          </>
        ) : (
          <>
            <p style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--coral)', marginBottom: '0.4rem' }}>
              Gallery Study · {item.data.category}
            </p>
            <h2 id="project-note-title" className="font-display" style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.5rem)', fontWeight: 700, marginBottom: '1rem' }}>
              {item.data.title}
            </h2>
            <p style={{ fontSize: '1.04rem', color: 'var(--ink-soft)', lineHeight: 1.65, marginBottom: '1.6rem' }}>
              {item.data.description}
            </p>
          </>
        )}

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
          <a
            href={OWNER.legacyRoomUrl}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.68rem 1.25rem',
              background: '#111111',
              color: '#FFFFFF',
              fontSize: '0.84rem',
              fontWeight: 600,
              border: '2px solid #111',
            }}
          >
            3D Gallery Room <ArrowUpRight size={15} />
          </a>
          <button type="button" className="ink-link" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
