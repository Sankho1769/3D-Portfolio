import { useState } from 'react';
import { ArrowRight, Plus, Minus } from 'lucide-react';
import { SERVICE_PILLARS } from '../data/portfolio';

export function ServicesScene() {
  const [activeId, setActiveId] = useState<string>(SERVICE_PILLARS[0].id);

  return (
    <section
      id="services"
      className="scene"
      style={{
        paddingBlock: 'clamp(5.5rem, 11vh, 9rem)',
        background:
          'linear-gradient(180deg, #1A1C20 0%, #202327 52%, #181B20 100%)',
        color: 'var(--evo-paper)',
      }}
      aria-labelledby="services-heading"
    >
      {/* Subtle architectural elevation grid SVG backdrop */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 700"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          opacity: 0.06,
          pointerEvents: 'none',
        }}
      >
        <path d="M0 140 H1440 M0 280 H1440 M0 420 H1440 M0 560 H1440" stroke="#D49A5A" strokeWidth="1" />
        <path d="M360 0 V700 M720 0 V700 M1080 0 V700" stroke="#B7B5AD" strokeWidth="1" />
      </svg>

      <div className="container" style={{ position: 'relative' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '2rem',
            marginBottom: 'clamp(3rem, 6vh, 4.5rem)',
          }}
        >
          <div style={{ maxWidth: '640px' }}>
            <p className="kicker" style={{ color: 'var(--evo-sunset)', marginBottom: '1rem' }}>
              Scene 05 · Our Services
            </p>
            <h2
              id="services-heading"
              className="display-title"
              style={{ fontSize: 'var(--text-scene)', color: 'var(--evo-white)' }}
            >
              Outcomes before <span className="display-italic">specifications.</span>
            </h2>
          </div>
          <p className="scene-lead" style={{ maxWidth: '42ch', color: 'rgba(242, 240, 232, 0.78)' }}>
            Grounded in the 12 core capability domains from the portfolio repository — organized
            around the problem solved and why it matters to you.
          </p>
        </div>

        <div className="hairline-top">
          {SERVICE_PILLARS.map((service) => {
            const isOpen = activeId === service.id;
            return (
              <div
                key={service.id}
                className="hairline-bottom"
                style={{
                  borderColor: isOpen ? 'rgba(212, 154, 90, 0.45)' : 'rgba(242, 240, 232, 0.14)',
                  transition: 'border-color 0.35s ease',
                }}
              >
                <button
                  type="button"
                  onClick={() => setActiveId(isOpen ? '' : service.id)}
                  aria-expanded={isOpen}
                  aria-controls={`service-panel-${service.id}`}
                  style={{
                    width: '100%',
                    paddingBlock: 'clamp(1.5rem, 3vw, 2.2rem)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1.5rem',
                    textAlign: 'left',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 'clamp(1rem, 3vw, 2.5rem)', flexWrap: 'wrap' }}>
                    <span
                      style={{
                        fontSize: '0.78rem',
                        letterSpacing: '0.2em',
                        color: isOpen ? 'var(--evo-amber-glow)' : 'rgba(242, 240, 232, 0.5)',
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {service.index}
                    </span>
                    <span
                      className="font-display"
                      style={{
                        fontSize: 'clamp(1.45rem, 2.8vw, 2.35rem)',
                        fontWeight: isOpen ? 500 : 400,
                        color: isOpen ? 'var(--evo-white)' : 'rgba(242, 240, 232, 0.85)',
                        transition: 'color 0.3s ease',
                      }}
                    >
                      {service.title}
                    </span>
                  </div>
                  <span
                    style={{
                      width: '38px',
                      height: '38px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: `1px solid ${isOpen ? 'var(--evo-sunset)' : 'rgba(242,240,232,0.25)'}`,
                      color: isOpen ? 'var(--evo-amber-glow)' : 'rgba(242,240,232,0.75)',
                      flexShrink: 0,
                      transition: 'all 0.3s ease',
                    }}
                    aria-hidden="true"
                  >
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={`service-panel-${service.id}`}
                    style={{
                      paddingBottom: 'clamp(2rem, 3.5vw, 3rem)',
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
                      gap: 'clamp(1.5rem, 3vw, 2.5rem)',
                    }}
                  >
                    <div>
                      <p
                        style={{
                          fontSize: '0.68rem',
                          letterSpacing: '0.2em',
                          textTransform: 'uppercase',
                          color: 'var(--evo-sunset)',
                          marginBottom: '0.5rem',
                        }}
                      >
                        The Problem
                      </p>
                      <p style={{ color: 'rgba(242, 240, 232, 0.86)', fontSize: '0.96rem' }}>
                        {service.problem}
                      </p>
                    </div>
                    <div>
                      <p
                        style={{
                          fontSize: '0.68rem',
                          letterSpacing: '0.2em',
                          textTransform: 'uppercase',
                          color: 'var(--evo-sunset)',
                          marginBottom: '0.5rem',
                        }}
                      >
                        The Solution
                      </p>
                      <p style={{ color: 'rgba(242, 240, 232, 0.86)', fontSize: '0.96rem' }}>
                        {service.solution}
                      </p>
                    </div>
                    <div>
                      <p
                        style={{
                          fontSize: '0.68rem',
                          letterSpacing: '0.2em',
                          textTransform: 'uppercase',
                          color: 'var(--evo-sunset)',
                          marginBottom: '0.5rem',
                        }}
                      >
                        What We Deliver
                      </p>
                      <p style={{ color: 'rgba(242, 240, 232, 0.86)', fontSize: '0.96rem' }}>
                        {service.deliverable}
                      </p>
                    </div>
                    <div>
                      <p
                        style={{
                          fontSize: '0.68rem',
                          letterSpacing: '0.2em',
                          textTransform: 'uppercase',
                          color: 'var(--evo-amber-glow)',
                          marginBottom: '0.5rem',
                        }}
                      >
                        Why It Matters
                      </p>
                      <p style={{ color: 'var(--evo-white)', fontSize: '0.96rem' }}>
                        {service.whyItMatters}
                      </p>
                    </div>

                    <div
                      style={{
                        gridColumn: '1 / -1',
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '1rem',
                        paddingTop: '1rem',
                        borderTop: '1px solid rgba(242, 240, 232, 0.1)',
                      }}
                    >
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                        {service.domains.map((domain) => (
                          <span
                            key={domain}
                            style={{
                              fontSize: '0.72rem',
                              letterSpacing: '0.12em',
                              textTransform: 'uppercase',
                              padding: '0.32rem 0.7rem',
                              border: '1px solid rgba(212, 154, 90, 0.35)',
                              color: 'rgba(242, 240, 232, 0.85)',
                            }}
                          >
                            {domain}
                          </span>
                        ))}
                      </div>
                      <a
                        href="#contact"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          fontSize: '0.76rem',
                          letterSpacing: '0.16em',
                          textTransform: 'uppercase',
                          color: 'var(--evo-amber-glow)',
                        }}
                      >
                        Discuss this outcome
                        <ArrowRight size={14} />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
