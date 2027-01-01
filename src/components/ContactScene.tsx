import { useEffect, useRef, useState, type FormEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, Copy, Github, Mail, Send, Trash2, X } from 'lucide-react';
import { OWNER } from '../data/portfolio';

import { AmbientCanvas } from './AmbientCanvas';

gsap.registerPlugin(ScrollTrigger);

export function ContactScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);

  const [copied, setCopied] = useState(false);
  const [showBin, setShowBin] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Reference video 01:50 finale: calm cinematic camera PULL-BACK over the horizon!
      gsap.fromTo(
        bgRef.current,
        { scale: 1.18, yPercent: 6 },
        {
          scale: 1.0,
          yPercent: -2,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: 0.7,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(OWNER.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback: open mailto
      window.location.href = `mailto:${OWNER.email}`;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    const subject = encodeURIComponent(`Inquiry from ${name.trim()} — THE EVOLUTION`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
    );
    window.location.href = `mailto:${OWNER.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="scene"
      style={{
        minHeight: '96svh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        paddingTop: 'clamp(5.5rem, 11vh, 9rem)',
        paddingBottom: '2.5rem',
        backgroundColor: 'var(--evo-abyss)',
        color: 'var(--evo-paper)',
      }}
      aria-labelledby="contact-heading"
    >
      <picture>
        <source media="(max-width: 768px)" srcSet="/images/smart-world-hero-sm.webp" />
        <img
          ref={bgRef}
          src="/images/smart-world-hero.webp"
          alt="Futuristic sustainable smart city glowing with cyan and teal light beside forested mountains and a calm twilight river"
          className="scene-bg"
          loading="lazy"
        />
      </picture>

      <div
        className="scene-veil"
        style={{
          background:
            'linear-gradient(100deg, rgba(5, 20, 30, 0.94) 0%, rgba(6, 26, 38, 0.8) 50%, rgba(6, 26, 38, 0.42) 84%, rgba(5, 20, 30, 0.72) 100%), linear-gradient(to bottom, rgba(9, 42, 60, 0.96) 0%, transparent 20%, transparent 72%, rgba(4, 14, 21, 0.98) 100%)',
        }}
      />
      <AmbientCanvas variant="smart" count={32} />

      {/* Peaceful drifting horizon rings & light-vessel gliding across the twilight river (homage to 01:50!) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 820"
        preserveAspectRatio="xMidYMax slice"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: -1,
          opacity: 0.45,
        }}
      >
        <g transform="translate(1060, 410)">
          <circle r="150" fill="none" stroke="rgba(118,220,229,0.22)" strokeWidth="1" className="beacon-pulse" />
          <circle r="220" fill="none" stroke="rgba(0,175,192,0.16)" strokeWidth="1" strokeDasharray="10 18" className="orbit-slow" />
        </g>
        <g className="drift-craft" transform="translate(920, 695)">
          <path d="M0 10 Q32 0 68 10 L58 18 L10 18 Z" fill="rgba(5,24,36,0.9)" stroke="#76DCE5" strokeWidth="1.2" />
          <line x1="16" y1="22" x2="52" y2="22" stroke="rgba(118,220,229,0.55)" strokeWidth="1.2" />
        </g>
      </svg>

      <div className="container" style={{ position: 'relative', marginBlock: 'auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: 'clamp(2.5rem, 6vw, 5rem)',
            alignItems: 'start',
          }}
        >
          {/* Left: Closing Headline & Direct Contact */}
          <div>
            <p className="kicker" style={{ color: 'var(--evo-cyan)', marginBottom: '1.1rem' }}>
              Scene 10 · The Smart World
            </p>
            <h2
              id="contact-heading"
              className="display-title"
              style={{
                fontSize: 'clamp(2.4rem, 5vw, 4.4rem)',
                color: 'var(--evo-white)',
                maxWidth: '14ch',
              }}
            >
              Tomorrow is built by what we create <span className="display-italic">today.</span>
            </h2>
            <p
              className="scene-lead"
              style={{ marginTop: '1.5rem', color: 'rgba(220, 236, 240, 0.88)' }}
            >
              Have an idea to explore, a system to evolve, or a product waiting to take shape?
              Let&apos;s start a clear conversation.
            </p>

            <div
              style={{
                marginTop: '2.25rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
                <a
                  href={`mailto:${OWNER.email}`}
                  className="btn-cyan"
                  aria-label={`Email ${OWNER.email}`}
                >
                  <Mail size={15} />
                  {OWNER.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="btn-ghost"
                  style={{ borderColor: 'rgba(118, 220, 229, 0.4)' }}
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '1.5rem',
                  marginTop: '0.5rem',
                  fontSize: '0.8rem',
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: 'rgba(220, 236, 240, 0.82)',
                }}
              >
                <a
                  href={OWNER.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}
                >
                  <Github size={15} />
                  GitHub ↗
                </a>
                <a
                  href={OWNER.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}
                >
                  Source Repo
                  <ArrowUpRight size={14} />
                </a>
                <a
                  href={OWNER.legacyRoomUrl}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    color: 'var(--evo-cyan)',
                  }}
                >
                  Original 3D Room
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Clean Architectural Inquiry Form */}
          <form
            onSubmit={handleSubmit}
            style={{
              padding: 'clamp(1.75rem, 3.5vw, 2.5rem)',
              border: '1px solid rgba(118, 220, 229, 0.25)',
              background: 'rgba(5, 22, 32, 0.72)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
            }}
          >
            <p
              style={{
                fontSize: '0.72rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--evo-cyan)',
                marginBottom: '1.5rem',
              }}
            >
              Start a Conversation
            </p>

            <div style={{ display: 'grid', gap: '1.25rem' }}>
              <label style={{ display: 'grid', gap: '0.4rem' }}>
                <span style={{ fontSize: '0.76rem', letterSpacing: '0.12em', textTransform: 'uppercase', opacity: 0.8 }}>
                  Your Name
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  style={{
                    background: 'rgba(248, 250, 248, 0.05)',
                    border: 'none',
                    borderBottom: '1px solid rgba(118, 220, 229, 0.35)',
                    padding: '0.75rem 0.65rem',
                    fontSize: '0.96rem',
                    color: '#fff',
                  }}
                />
              </label>

              <label style={{ display: 'grid', gap: '0.4rem' }}>
                <span style={{ fontSize: '0.76rem', letterSpacing: '0.12em', textTransform: 'uppercase', opacity: 0.8 }}>
                  Email Address
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  style={{
                    background: 'rgba(248, 250, 248, 0.05)',
                    border: 'none',
                    borderBottom: '1px solid rgba(118, 220, 229, 0.35)',
                    padding: '0.75rem 0.65rem',
                    fontSize: '0.96rem',
                    color: '#fff',
                  }}
                />
              </label>

              <label style={{ display: 'grid', gap: '0.4rem' }}>
                <span style={{ fontSize: '0.76rem', letterSpacing: '0.12em', textTransform: 'uppercase', opacity: 0.8 }}>
                  What would you like to build?
                </span>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the challenge, goal, or idea..."
                  style={{
                    background: 'rgba(248, 250, 248, 0.05)',
                    border: 'none',
                    borderBottom: '1px solid rgba(118, 220, 229, 0.35)',
                    padding: '0.75rem 0.65rem',
                    fontSize: '0.96rem',
                    color: '#fff',
                    resize: 'vertical',
                  }}
                />
              </label>

              <button type="submit" className="btn-cyan" style={{ justifyContent: 'center', marginTop: '0.5rem' }}>
                <Send size={14} />
                Compose Email
              </button>

              {submitted ? (
                <p style={{ fontSize: '0.84rem', color: 'var(--evo-cyan)', lineHeight: 1.5 }}>
                  Your default mail app has been opened with this message pre-filled. You can also
                  email directly at {OWNER.email}.
                </p>
              ) : (
                <p style={{ fontSize: '0.78rem', color: 'rgba(220, 236, 240, 0.62)', lineHeight: 1.5 }}>
                  Static site delivery: submitting opens a pre-filled email draft directly to{' '}
                  {OWNER.email} — no hidden backend or tracking.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Footer / Colophon */}
      <footer
        className="container"
        style={{
          marginTop: 'clamp(3.5rem, 7vh, 5.5rem)',
          paddingTop: '1.5rem',
          borderTop: '1px solid rgba(118, 220, 229, 0.16)',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
          fontSize: '0.78rem',
          color: 'rgba(220, 236, 240, 0.68)',
        }}
      >
        <span>
          © {new Date().getFullYear()} {OWNER.name} · {OWNER.brand} ({OWNER.tagline})
        </span>

        <button
          type="button"
          onClick={() => setShowBin(true)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            color: 'rgba(220, 236, 240, 0.7)',
            fontSize: '0.76rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}
        >
          <Trash2 size={13} />
          The Negativity Bin
        </button>
      </footer>

      {/* Playful homage modal preserving the original 3D room's Easter egg */}
      {showBin && (
        <div
          className="case-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="bin-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowBin(false);
          }}
        >
          <div
            className="case-sheet"
            style={{ maxWidth: '480px', padding: '2.25rem', textAlign: 'center' }}
          >
            <button
              type="button"
              onClick={() => setShowBin(false)}
              aria-label="Close modal"
              style={{ position: 'absolute', top: '1rem', right: '1rem', color: '#fff', padding: '0.4rem' }}
            >
              <X size={20} />
            </button>
            <Trash2 size={32} style={{ color: 'var(--evo-cyan)', margin: '0 auto 1rem' }} />
            <h3 id="bin-title" className="font-display" style={{ fontSize: '1.8rem', marginBottom: '0.75rem' }}>
              The Negativity Bin
            </h3>
            <p style={{ color: 'rgba(220, 236, 240, 0.85)', lineHeight: 1.7 }}>
              Here lies Impostor Syndrome, countless syntax errors, procrastination, and rejections.
              <br />
              <br />
              Carried over from the original 3D Portfolio Room — they stay securely in this bin so
              we can focus on building great things.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
