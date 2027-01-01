import { useState } from 'react';
import { Award, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS, HACKATHONS, WHY_PRINCIPLES } from '../data/portfolio';

export function RecognitionAndWhyScene() {
  const [tab, setTab] = useState<'hackathons' | 'certifications'>('hackathons');

  return (
    <section
      id="why"
      className="scene"
      style={{
        paddingBlock: 'clamp(5.5rem, 11vh, 9.5rem)',
        background:
          'linear-gradient(180deg, #051824 0%, #072233 52%, #092A3C 100%)',
        color: 'var(--evo-paper)',
      }}
      aria-labelledby="why-heading"
    >
      {/* Subtle geometric cyan orbital rings recreated cleanly in SVG */}
      <svg
        aria-hidden="true"
        viewBox="0 0 900 900"
        style={{
          position: 'absolute',
          right: '-18%',
          top: '6%',
          width: 'clamp(360px, 52vw, 760px)',
          height: 'auto',
          opacity: 0.14,
          pointerEvents: 'none',
        }}
      >
        <g className="orbit-slow">
          <circle cx="450" cy="450" r="340" fill="none" stroke="#76DCE5" strokeWidth="1" strokeDasharray="18 28" />
          <circle cx="450" cy="450" r="260" fill="none" stroke="#00AFC0" strokeWidth="1.2" strokeDasharray="6 14" />
        </g>
        <g className="orbit-reverse">
          <circle cx="450" cy="450" r="190" fill="none" stroke="#76DCE5" strokeWidth="0.8" strokeDasharray="48 22" />
        </g>
      </svg>

      <div className="container" style={{ position: 'relative' }}>
        {/* Part A: Why Choose Us */}
        <div style={{ maxWidth: '680px', marginBottom: 'clamp(3rem, 6vh, 4.5rem)' }}>
          <p className="kicker" style={{ color: 'var(--evo-cyan)', marginBottom: '1rem' }}>
            Scene 09 · Why Work Together
          </p>
          <h2
            id="why-heading"
            className="display-title"
            style={{ fontSize: 'var(--text-scene)', color: 'var(--evo-white)' }}
          >
            Built with <span className="display-italic">restraint,</span> delivered with intent.
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: 'clamp(2rem, 4vw, 3rem) clamp(2rem, 4vw, 3.5rem)',
            borderTop: '1px solid rgba(118, 220, 229, 0.22)',
            paddingTop: '2.5rem',
            marginBottom: 'clamp(4.5rem, 9vh, 7rem)',
          }}
        >
          {WHY_PRINCIPLES.map((item) => (
            <div key={item.index}>
              <span
                style={{
                  fontSize: '0.7rem',
                  letterSpacing: '0.2em',
                  color: 'var(--evo-cyan)',
                  display: 'block',
                  marginBottom: '0.6rem',
                }}
              >
                {item.index}
              </span>
              <h3
                className="font-display"
                style={{
                  fontSize: 'clamp(1.25rem, 1.9vw, 1.55rem)',
                  fontWeight: 500,
                  color: 'var(--evo-white)',
                  marginBottom: '0.55rem',
                }}
              >
                {item.title}
              </h3>
              <p style={{ color: 'rgba(220, 230, 214, 0.82)', fontSize: '0.95rem', lineHeight: 1.65 }}>
                {item.body}
              </p>
            </div>
          ))}
        </div>

        {/* Part B: Hackathons & Certifications from the existing repository */}
        <div
          style={{
            borderTop: '1px solid rgba(118, 220, 229, 0.22)',
            paddingTop: 'clamp(3rem, 6vh, 4.5rem)',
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
              <p className="kicker" style={{ color: 'var(--evo-teal)', marginBottom: '0.7rem' }}>
                From the Original Portfolio Room
              </p>
              <h3
                className="display-title"
                style={{ fontSize: 'var(--text-subscene)', color: 'var(--evo-white)' }}
              >
                Hackathons &amp; <span className="display-italic">credentials.</span>
              </h3>
            </div>

            <div role="tablist" aria-label="Recognition categories" style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'hackathons'}
                onClick={() => setTab('hackathons')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.74rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  padding: '0.55rem 1.05rem',
                  border: `1px solid ${tab === 'hackathons' ? 'var(--evo-cyan)' : 'rgba(248,250,248,0.2)'}`,
                  background: tab === 'hackathons' ? 'rgba(118, 220, 229, 0.14)' : 'transparent',
                  color: tab === 'hackathons' ? 'var(--evo-cyan)' : 'rgba(248,250,248,0.75)',
                }}
              >
                <Award size={14} />
                Hackathons (5)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'certifications'}
                onClick={() => setTab('certifications')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.74rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  padding: '0.55rem 1.05rem',
                  border: `1px solid ${tab === 'certifications' ? 'var(--evo-cyan)' : 'rgba(248,250,248,0.2)'}`,
                  background: tab === 'certifications' ? 'rgba(118, 220, 229, 0.14)' : 'transparent',
                  color: tab === 'certifications' ? 'var(--evo-cyan)' : 'rgba(248,250,248,0.75)',
                }}
              >
                <ShieldCheck size={14} />
                Certifications (12)
              </button>
            </div>
          </div>

          {tab === 'hackathons' ? (
            <div className="hairline-top">
              {HACKATHONS.map((hack) => (
                <div
                  key={hack.id}
                  className="hairline-bottom hackathon-row"
                >
                  <h4
                    className="font-display"
                    style={{ fontSize: '1.3rem', color: 'var(--evo-white)', fontWeight: 500 }}
                  >
                    {hack.title}
                  </h4>
                  <span
                    style={{
                      fontSize: '0.74rem',
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: hack.accent,
                      fontWeight: 600,
                    }}
                  >
                    {hack.award}
                  </span>
                  <p style={{ color: 'rgba(220, 230, 214, 0.8)', fontSize: '0.94rem' }}>
                    {hack.description}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                gap: '0 2.5rem',
                borderTop: '1px solid rgba(118, 220, 229, 0.15)',
              }}
            >
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="hairline-bottom"
                  style={{
                    borderColor: 'rgba(118, 220, 229, 0.12)',
                    paddingBlock: '1.1rem',
                  }}
                >
                  <p
                    className="font-display"
                    style={{ fontSize: '1.12rem', color: 'var(--evo-white)', marginBottom: '0.2rem' }}
                  >
                    {cert.title}
                  </p>
                  <p
                    style={{
                      fontSize: '0.72rem',
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: 'var(--evo-cyan)',
                      opacity: 0.85,
                    }}
                  >
                    {cert.focus}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
