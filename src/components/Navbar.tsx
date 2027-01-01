import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, OWNER } from '../data/portfolio';

export type WorldId = 'nature' | 'city' | 'smart';

interface NavbarProps {
  activeSection: string;
  activeWorld: WorldId;
  scrollProgress: number;
}

const WORLD_LABELS: Record<WorldId, string> = {
  nature: '01 · Nature',
  city: '02 · City',
  smart: '03 · Smart',
};

export function Navbar({ activeSection, activeWorld, scrollProgress }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const navigateTo = (id: string) => {
    setDrawerOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`evo-nav world-${activeWorld} ${scrolled ? 'is-scrolled' : ''}`}
        role="banner"
      >
        <a
          href="#home"
          className="evo-brand"
          onClick={(e) => {
            e.preventDefault();
            navigateTo('home');
          }}
          aria-label={`${OWNER.brand} — Back to top`}
        >
          <svg
            className="evo-brand-mark"
            viewBox="0 0 64 64"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="32"
              cy="32"
              r="24"
              stroke="rgba(248,250,248,0.3)"
              strokeWidth="1.5"
            />
            <circle
              cx="32"
              cy="32"
              r="24"
              stroke={
                activeWorld === 'nature'
                  ? '#6F9B58'
                  : activeWorld === 'city'
                    ? '#D49A5A'
                    : '#76DCE5'
              }
              strokeWidth="2"
              strokeDasharray="56 96"
              strokeLinecap="round"
            />
            <path
              d="M19 42 C26 26, 36 26, 45 20"
              stroke="#F8FAF8"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <circle cx="19" cy="42" r="3" fill="#6F9B58" />
            <circle cx="32" cy="28" r="3" fill="#D49A5A" />
            <circle cx="45" cy="20" r="3" fill="#76DCE5" />
          </svg>
          <span>{OWNER.brand}</span>
        </a>

        <nav aria-label="Primary navigation">
          <ul className="evo-nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`evo-nav-link ${activeSection === item.id ? 'is-active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(item.id);
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span className="evo-world-pill" aria-live="polite">
            <span className="evo-world-dot" aria-hidden="true" />
            {WORLD_LABELS[activeWorld]}
          </span>
          <button
            type="button"
            className="evo-menu-btn"
            aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen((v) => !v)}
          >
            {drawerOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <div className="evo-progress-track" aria-hidden="true">
          <div
            className="evo-progress-bar"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
      </header>

      {/* Right-edge desktop world progression indicator */}
      <aside className="world-rail" aria-label="World chapters">
        {[
          { id: 'home', world: 'nature' as WorldId, label: 'Nature' },
          { id: 'city', world: 'city' as WorldId, label: 'City' },
          { id: 'smart', world: 'smart' as WorldId, label: 'Smart' },
        ].map((chapter) => (
          <button
            key={chapter.world}
            type="button"
            data-world={chapter.world}
            className={`world-rail-item ${activeWorld === chapter.world ? 'is-active' : ''}`}
            onClick={() => navigateTo(chapter.id)}
            aria-label={`Jump to ${chapter.label} world`}
          >
            <span className="world-rail-label">{chapter.label}</span>
            <span className="world-rail-dot" aria-hidden="true" />
          </button>
        ))}
      </aside>

      {/* Full-screen mobile drawer */}
      {drawerOpen && (
        <div
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close navigation menu"
            style={{
              position: 'absolute',
              top: '1.05rem',
              right: 'var(--gutter)',
              width: '44px',
              height: '44px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid rgba(248, 250, 248, 0.25)',
              color: 'var(--evo-white)',
            }}
          >
            <X size={22} />
          </button>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="mobile-drawer-link"
              onClick={(e) => {
                e.preventDefault();
                navigateTo(item.id);
              }}
            >
              <span>{item.label}</span>
              <span className="mobile-drawer-num">{item.num}</span>
            </a>
          ))}
          <a
            href={OWNER.legacyRoomUrl}
            style={{
              marginTop: '2rem',
              fontSize: '0.82rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'var(--evo-cyan)',
            }}
          >
            Enter Original 3D Room ↗
          </a>
        </div>
      )}
    </>
  );
}
