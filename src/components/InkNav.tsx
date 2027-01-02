import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { OWNER } from '../data/portfolio';

interface InkNavProps {
  activeSection: string;
  isDarkBg: boolean;
  scrollProgress: number;
}

const LINKS = [
  { id: 'work', label: 'Gallery' },
  { id: 'awards', label: 'Journey' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export function InkNav({ activeSection, isDarkBg, scrollProgress }: InkNavProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Continuous hand-ink vermilion scroll stroke along top edge */}
      <div className="scroll-ink-track" aria-hidden="true">
        <div
          className="scroll-ink-fill"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <header className={`ink-nav ${isDarkBg ? 'is-dark' : 'is-light'}`} role="banner">
        <a
          href="#home"
          className="ink-nav-brand-chip"
          onClick={(e) => {
            e.preventDefault();
            go('home');
          }}
          aria-label={`${OWNER.name} — Back to top`}
        >
          {/* Ink brush monogram "AS" with vermilion sun dot (always legible over any art!) */}
          <svg width="42" height="32" viewBox="0 0 64 48" fill="none" aria-hidden="true">
            <circle cx="44" cy="14" r="9" fill="#D7433B" />
            <text
              x="2"
              y="38"
              fontFamily="Playfair Display, Georgia, serif"
              fontWeight="800"
              fontStyle="italic"
              fontSize="35"
              letterSpacing="-2"
              fill={isDarkBg ? '#F8F8F8' : '#171717'}
            >
              AS
            </text>
          </svg>
        </a>

        <nav aria-label="Primary navigation" className="ink-nav-links-chip">
          <ul className="ink-nav-links">
            {LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`ink-nav-link ${activeSection === link.id ? 'is-active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    go(link.id);
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="ink-burger ink-nav-brand-chip"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      {open && (
        <div className="ink-drawer" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close navigation menu"
            style={{
              position: 'absolute',
              top: '1rem',
              right: 'var(--gutter)',
              width: '44px',
              height: '44px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '2px solid #111',
            }}
          >
            <X size={22} />
          </button>
          {LINKS.map((link, idx) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="ink-drawer-link"
              onClick={(e) => {
                e.preventDefault();
                go(link.id);
              }}
            >
              <span>{link.label}</span>
              <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.82rem', color: 'var(--coral)' }}>
                0{idx + 1}
              </span>
            </a>
          ))}
          <a
            href={OWNER.legacyRoomUrl}
            style={{ marginTop: '2rem', fontSize: '0.88rem', fontWeight: 600, color: 'var(--coral)' }}
          >
            Enter 3D Gallery Room ↗
          </a>
        </div>
      )}
    </>
  );
}
