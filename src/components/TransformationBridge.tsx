import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AmbientCanvas } from './AmbientCanvas';

gsap.registerPlugin(ScrollTrigger);

interface TransformationBridgeProps {
  id?: string;
  mode: 'nature-to-city' | 'city-to-smart';
  kicker: string;
  titleLine1: string;
  titleItalic: string;
  caption: string;
  fromLabel: string;
  midLabel: string;
  toLabel: string;
  fromImage: string;
  fromImageSm: string;
  midImage: string;
  midImageSm: string;
  toImage: string;
  toImageSm: string;
  fromAlt: string;
  midAlt: string;
  toAlt: string;
  accentColor: string;
  tintStart: string;
  tintEnd: string;
  showPanoramaRibbon?: boolean;
}

export function TransformationBridge({
  id,
  mode,
  kicker,
  titleLine1,
  titleItalic,
  caption,
  fromLabel,
  midLabel,
  toLabel,
  fromImage,
  fromImageSm,
  midImage,
  midImageSm,
  toImage,
  toImageSm,
  fromAlt,
  midAlt,
  toAlt,
  accentColor,
  tintStart,
  tintEnd,
  showPanoramaRibbon = false,
}: TransformationBridgeProps) {
  const wrapperRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const midLayerRef = useRef<HTMLDivElement>(null);
  const toLayerRef = useRef<HTMLDivElement>(null);
  const fromImgRef = useRef<HTMLImageElement>(null);
  const midImgRef = useRef<HTMLImageElement>(null);
  const toImgRef = useRef<HTMLImageElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const trainRef = useRef<SVGGElement>(null);
  const skylineRef = useRef<SVGGElement>(null);
  const globeGroupRef = useRef<SVGGElement>(null);
  const turbineBlade1Ref = useRef<SVGGElement>(null);
  const turbineBlade2Ref = useRef<SVGGElement>(null);
  const satelliteRef = useRef<SVGGElement>(null);
  const meterRef = useRef<HTMLDivElement>(null);
  const phase1Ref = useRef<HTMLDivElement>(null);
  const phase2Ref = useRef<HTMLDivElement>(null);
  const phase3Ref = useRef<HTMLDivElement>(null);
  const step1Ref = useRef<HTMLSpanElement>(null);
  const step2Ref = useRef<HTMLSpanElement>(null);
  const step3Ref = useRef<HTMLSpanElement>(null);

  const isNatureCity = mode === 'nature-to-city';

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      if (midLayerRef.current) midLayerRef.current.style.opacity = '1';
      return;
    }

    const mm = gsap.matchMedia();

    // Desktop & Tablet: Full theatrical pinned scroll choreography!
    mm.add('(min-width: 821px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: '+=240%',
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Continuous cross-dissolve + cinematic camera push across 3 full-bleed worlds
      tl.fromTo(
        fromImgRef.current,
        { scale: 1.06, xPercent: 0 },
        { scale: 1.15, xPercent: -2.0, ease: 'none', duration: 0.55 },
        0,
      )
        .fromTo(
          midLayerRef.current,
          { opacity: 0 },
          { opacity: 1, ease: 'power1.inOut', duration: 0.34 },
          0.14,
        )
        .fromTo(
          midImgRef.current,
          { scale: 1.14, xPercent: 1.8 },
          { scale: 1.04, xPercent: -1.4, ease: 'none', duration: 0.85 },
          0.1,
        )
        .fromTo(
          toLayerRef.current,
          { opacity: 0 },
          { opacity: 1, ease: 'power1.inOut', duration: 0.34 },
          0.56,
        )
        .fromTo(
          toImgRef.current,
          { scale: 1.12, xPercent: -1.4 },
          { scale: 1.02, xPercent: 0, ease: 'none', duration: 0.44 },
          0.56,
        );

      // Iconic anchored sun/energy orb arcing across the sky & morphing color!
      if (orbRef.current) {
        tl.fromTo(
          orbRef.current,
          {
            xPercent: isNatureCity ? -20 : 12,
            yPercent: 18,
            scale: 0.85,
            background: isNatureCity
              ? 'radial-gradient(circle, rgba(255,244,198,0.88) 0%, rgba(212,154,90,0.45) 48%, transparent 74%)'
              : 'radial-gradient(circle, rgba(232,184,125,0.78) 0%, rgba(212,154,90,0.38) 48%, transparent 74%)',
          },
          {
            xPercent: isNatureCity ? 60 : -15,
            yPercent: -24,
            scale: 1.25,
            background: isNatureCity
              ? 'radial-gradient(circle, rgba(242,168,94,0.82) 0%, rgba(212,154,90,0.42) 48%, transparent 74%)'
              : 'radial-gradient(circle, rgba(118,220,229,0.78) 0%, rgba(0,175,192,0.35) 52%, transparent 76%)',
            ease: 'sine.inOut',
            duration: 1,
          },
          0,
        );
      }

      if (isNatureCity) {
        // NATURE → CITY: Rising skyline silhouettes + horizontal gliding commuter train!
        if (skylineRef.current) {
          tl.fromTo(
            skylineRef.current,
            { y: 170, opacity: 0 },
            { y: 0, opacity: 0.72, ease: 'power2.out', duration: 0.45 },
            0.32,
          ).to(skylineRef.current, { y: 40, opacity: 0.18, duration: 0.2 }, 0.82);
        }
        if (trainRef.current) {
          tl.fromTo(
            trainRef.current,
            { x: -460, opacity: 0 },
            { x: 1580, opacity: 0.95, ease: 'none', duration: 0.72 },
            0.22,
          );
        }
      } else {
        // CITY → SMART: Spinning wind turbines + rotating network globe + orbiting satellite + maglev pod!
        if (turbineBlade1Ref.current && turbineBlade2Ref.current) {
          tl.to(
            [turbineBlade1Ref.current, turbineBlade2Ref.current],
            { rotation: 480, transformOrigin: 'center center', ease: 'none', duration: 1 },
            0,
          );
        }
        if (globeGroupRef.current) {
          tl.fromTo(
            globeGroupRef.current,
            { scale: 0.55, opacity: 0, rotation: -35, transformOrigin: 'center center' },
            { scale: 1, opacity: 0.9, rotation: 55, transformOrigin: 'center center', ease: 'power2.out', duration: 0.55 },
            0.34,
          );
        }
        if (satelliteRef.current) {
          tl.fromTo(
            satelliteRef.current,
            { rotation: -20, transformOrigin: '260px 260px', opacity: 0 },
            { rotation: 340, transformOrigin: '260px 260px', opacity: 1, ease: 'none', duration: 0.7 },
            0.3,
          );
        }
        if (trainRef.current) {
          tl.fromTo(
            trainRef.current,
            { x: 1580, opacity: 0 },
            { x: -460, opacity: 0.95, ease: 'none', duration: 0.62 },
            0.34,
          );
        }
      }

      // Kinetic left-aligned chapter story swaps (like the video's "Based in..." / "My journey." beats!)
      tl.fromTo(phase1Ref.current, { y: 0, opacity: 1 }, { y: -26, opacity: 0, duration: 0.16 }, 0.24)
        .fromTo(phase2Ref.current, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.16 }, 0.30)
        .to(phase2Ref.current, { y: -26, opacity: 0, duration: 0.14 }, 0.58)
        .fromTo(phase3Ref.current, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.16 }, 0.64);

      // Bottom hairline meter & phase indicators
      tl.fromTo(meterRef.current, { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: 1 }, 0)
        .to(step1Ref.current, { opacity: 0.4, duration: 0.15 }, 0.28)
        .to(step2Ref.current, { opacity: 1, duration: 0.15 }, 0.30)
        .to(step2Ref.current, { opacity: 0.4, duration: 0.15 }, 0.62)
        .to(step3Ref.current, { opacity: 1, duration: 0.15 }, 0.64);
    });

    // Mobile: Smooth unpinned continuous dissolve
    mm.add('(max-width: 820px)', () => {
      gsap.fromTo(
        midLayerRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: stageRef.current,
            start: 'top 65%',
            end: 'center 35%',
            scrub: 0.5,
          },
        },
      );
      gsap.fromTo(
        toLayerRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: stageRef.current,
            start: 'center 45%',
            end: 'bottom 25%',
            scrub: 0.5,
          },
        },
      );
    });

    return () => mm.revert();
  }, [isNatureCity]);

  return (
    <section
      id={id}
      ref={wrapperRef}
      style={{ position: 'relative', backgroundColor: tintStart }}
      aria-label={`${fromLabel} to ${toLabel} transformation`}
    >
      <div ref={stageRef} className="transform-stage">
        {/* Layer 1: Origin World */}
        <div className="transform-layer" style={{ zIndex: 1 }}>
          <picture>
            <source media="(max-width: 768px)" srcSet={fromImageSm} />
            <img ref={fromImgRef} src={fromImage} alt={fromAlt} loading="lazy" />
          </picture>
        </div>

        {/* Layer 2: Continuous Bridge Render */}
        <div ref={midLayerRef} className="transform-layer" style={{ zIndex: 2, opacity: 0 }}>
          <picture>
            <source media="(max-width: 768px)" srcSet={midImageSm} />
            <img ref={midImgRef} src={midImage} alt={midAlt} loading="lazy" />
          </picture>
        </div>

        {/* Layer 3: Destination World */}
        <div ref={toLayerRef} className="transform-layer" style={{ zIndex: 3, opacity: 0 }}>
          <picture>
            <source media="(max-width: 768px)" srcSet={toImageSm} />
            <img ref={toImgRef} src={toImage} alt={toAlt} loading="lazy" />
          </picture>
        </div>

        {/* Morphing Anchored Sun / Energy Orb (homage to reference video focal sun) */}
        <div
          ref={orbRef}
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '18%',
            left: '38%',
            width: 'clamp(190px, 24vw, 340px)',
            aspectRatio: '1',
            borderRadius: '50%',
            mixBlendMode: 'screen',
            pointerEvents: 'none',
            zIndex: 4,
            opacity: 0.72,
          }}
        />

        {/* Ambient particles matching destination world */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 4, pointerEvents: 'none' }}>
          <AmbientCanvas variant={isNatureCity ? 'city' : 'smart'} count={28} />
        </div>

        {/* Theatrical SVG Motion Layer (Skyline rising + Passing Train OR Globe + Wind Turbines + Maglev) */}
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
            zIndex: 5,
          }}
        >
          {isNatureCity ? (
            <>
              {/* Rising architectural skyline silhouettes */}
              <g ref={skylineRef} fill="rgba(26, 30, 34, 0.58)" stroke="rgba(232, 184, 125, 0.28)" strokeWidth="1">
                <rect x="760" y="540" width="46" height="280" />
                <rect x="816" y="480" width="58" height="340" />
                <rect x="884" y="420" width="44" height="400" />
                <rect x="938" y="360" width="66" height="460" />
                <rect x="1014" y="445" width="54" height="375" />
                <rect x="1078" y="395" width="48" height="425" />
                <rect x="1136" y="505" width="70" height="315" />
                <rect x="1218" y="458" width="56" height="362" />
              </g>

              {/* Bridge deck horizon line */}
              <line x1="0" y1="686" x2="1440" y2="686" stroke="rgba(232, 184, 125, 0.3)" strokeWidth="1.5" />

              {/* Gliding streamlined commuter train (homage to reference video 00:12) */}
              <g ref={trainRef} opacity="0">
                <rect x="0" y="654" width="380" height="28" rx="10" fill="rgba(24, 28, 34, 0.92)" stroke="#E8B87D" strokeWidth="1.2" />
                {/* Glowing warm windows */}
                {[24, 62, 100, 138, 176, 214, 252, 290].map((wx) => (
                  <rect key={wx} x={wx} y="661" width="26" height="10" rx="2" fill="rgba(255, 224, 166, 0.85)" />
                ))}
                {/* Sleek headlight beam */}
                <polygon points="380,664 470,656 470,680 380,674" fill="url(#trainBeam)" />
                <defs>
                  <linearGradient id="trainBeam" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="rgba(255, 232, 178, 0.72)" />
                    <stop offset="100%" stopColor="rgba(255, 232, 178, 0)" />
                  </linearGradient>
                </defs>
              </g>
            </>
          ) : (
            <>
              {/* Subtle glowing elevated maglev track */}
              <path
                d="M-60 660 Q 720 610, 1500 665"
                fill="none"
                stroke="rgba(118, 220, 229, 0.28)"
                strokeWidth="1.8"
              />

              {/* Spinning Wind Turbines on right ridge */}
              <g transform="translate(1200, 420)" stroke="rgba(220, 244, 248, 0.65)" strokeWidth="2">
                <line x1="0" y1="0" x2="0" y2="175" strokeWidth="2.5" />
                <g ref={turbineBlade1Ref}>
                  <line x1="0" y1="0" x2="0" y2="-62" />
                  <line x1="0" y1="0" x2="54" y2="31" />
                  <line x1="0" y1="0" x2="-54" y2="31" />
                </g>
              </g>
              <g transform="translate(1310, 455)" stroke="rgba(118, 220, 229, 0.55)" strokeWidth="1.8">
                <line x1="0" y1="0" x2="0" y2="145" strokeWidth="2.2" />
                <g ref={turbineBlade2Ref}>
                  <line x1="0" y1="0" x2="0" y2="-48" />
                  <line x1="0" y1="0" x2="41" y2="24" />
                  <line x1="0" y1="0" x2="-41" y2="24" />
                </g>
              </g>

              {/* Rotating Smart Network Wireframe Globe + Orbiting Satellite (homage to reference video 00:18!) */}
              <g transform="translate(820, 110)">
                <g ref={globeGroupRef} opacity="0">
                  <circle cx="260" cy="260" r="140" fill="rgba(7, 81, 106, 0.14)" stroke="rgba(118, 220, 229, 0.52)" strokeWidth="1.2" />
                  <ellipse cx="260" cy="260" rx="64" ry="140" fill="none" stroke="rgba(118, 220, 229, 0.36)" strokeWidth="1" />
                  <ellipse cx="260" cy="260" rx="140" ry="52" fill="none" stroke="rgba(118, 220, 229, 0.34)" strokeWidth="1" />
                  <ellipse cx="260" cy="260" rx="195" ry="62" transform="rotate(-22 260 260)" fill="none" stroke="rgba(0, 175, 192, 0.45)" strokeWidth="1.2" strokeDasharray="8 10" />
                  {/* Glowing node pins */}
                  <circle cx="215" cy="195" r="4" fill="#76DCE5" />
                  <circle cx="318" cy="238" r="3.5" fill="#F8FAF8" />
                  <circle cx="242" cy="312" r="4" fill="#00AFC0" />
                  <path d="M215 195 Q270 175 318 238 Q290 290 242 312" fill="none" stroke="rgba(118,220,229,0.65)" strokeWidth="1.2" />
                </g>
                <g ref={satelliteRef} opacity="0">
                  <circle cx="260" cy="65" r="6" fill="#76DCE5" />
                  <circle cx="260" cy="65" r="13" fill="none" stroke="rgba(118,220,229,0.6)" strokeWidth="1.2" />
                  <line x1="244" y1="65" x2="276" y2="65" stroke="#F8FAF8" strokeWidth="1.6" />
                </g>
              </g>

              {/* Sleek Autonomous Maglev Pod gliding right-to-left */}
              <g ref={trainRef} opacity="0">
                <rect x="0" y="622" width="290" height="22" rx="11" fill="rgba(5, 24, 36, 0.92)" stroke="#76DCE5" strokeWidth="1.4" />
                <line x1="22" y1="633" x2="245" y2="633" stroke="#76DCE5" strokeWidth="2.5" strokeLinecap="round" opacity="0.9" />
                <line x1="290" y1="633" x2="410" y2="633" stroke="url(#maglevTrail)" strokeWidth="2.5" />
                <defs>
                  <linearGradient id="maglevTrail" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="rgba(118, 220, 229, 0.85)" />
                    <stop offset="100%" stopColor="rgba(118, 220, 229, 0)" />
                  </linearGradient>
                </defs>
              </g>
            </>
          )}
        </svg>

        {/* Soft cinema gradient veil keeping imagery luminous & headline razor-sharp */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 6,
            pointerEvents: 'none',
            background: `linear-gradient(to bottom, ${tintStart} 0%, rgba(0,0,0,0.16) 20%, rgba(0,0,0,0.14) 56%, rgba(5,16,22,0.78) 88%, ${tintEnd} 100%)`,
          }}
        />

        {/* Kinetic Swapping Left-Aligned Chapter Typography */}
        <div
          className="container"
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 7,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            paddingBottom: 'clamp(3rem, 7vh, 5.2rem)',
            pointerEvents: 'none',
          }}
        >
          <p className="kicker" style={{ color: accentColor, marginBottom: '0.85rem' }}>
            {kicker}
          </p>

          <div style={{ position: 'relative', minHeight: 'clamp(220px, 29vh, 290px)' }}>
            {/* Phase 1 (Visible on entry) */}
            <div ref={phase1Ref} style={{ position: 'absolute', inset: 'auto 0 0 0' }}>
              <h2
                className="display-title"
                style={{
                  fontSize: 'clamp(2.2rem, 4.5vw, 4.1rem)',
                  color: 'var(--evo-white)',
                  maxWidth: '18ch',
                  textShadow: '0 8px 34px rgba(0, 0, 0, 0.6)',
                }}
              >
                {titleLine1} <span className="display-italic">{titleItalic}</span>
              </h2>
              <p
                className="scene-lead"
                style={{
                  marginTop: '0.85rem',
                  color: 'rgba(248, 250, 248, 0.92)',
                  textShadow: '0 2px 18px rgba(0, 0, 0, 0.65)',
                }}
              >
                {caption}
              </p>
            </div>

            {/* Phase 2 (Mid transformation beat) */}
            <div ref={phase2Ref} style={{ position: 'absolute', inset: 'auto 0 0 0', opacity: 0 }}>
              <h2
                className="display-title"
                style={{
                  fontSize: 'clamp(2.2rem, 4.5vw, 4.1rem)',
                  color: 'var(--evo-white)',
                  maxWidth: '18ch',
                  textShadow: '0 8px 34px rgba(0, 0, 0, 0.6)',
                }}
              >
                {isNatureCity ? (
                  <>
                    Movement shapes <span className="display-italic">horizon.</span>
                  </>
                ) : (
                  <>
                    Systems begin to <span className="display-italic">listen.</span>
                  </>
                )}
              </h2>
              <p
                className="scene-lead"
                style={{
                  marginTop: '0.85rem',
                  color: 'rgba(248, 250, 248, 0.92)',
                  textShadow: '0 2px 18px rgba(0, 0, 0, 0.65)',
                }}
              >
                {isNatureCity
                  ? 'Stone promenades, transit lines, and shared infrastructure knit isolated terrain into a connected city.'
                  : 'Solar glass, green terraces, and clean energy weave quiet intelligence directly into the skyline.'}
              </p>
            </div>

            {/* Phase 3 (Arrival beat) */}
            <div ref={phase3Ref} style={{ position: 'absolute', inset: 'auto 0 0 0', opacity: 0 }}>
              <h2
                className="display-title"
                style={{
                  fontSize: 'clamp(2.2rem, 4.5vw, 4.1rem)',
                  color: 'var(--evo-white)',
                  maxWidth: '18ch',
                  textShadow: '0 8px 34px rgba(0, 0, 0, 0.6)',
                }}
              >
                {isNatureCity ? (
                  <>
                    Welcome to the <span className="display-italic">City.</span>
                  </>
                ) : (
                  <>
                    Welcome to the <span className="display-italic">Smart World.</span>
                  </>
                )}
              </h2>
              <p
                className="scene-lead"
                style={{
                  marginTop: '0.85rem',
                  color: 'rgba(248, 250, 248, 0.92)',
                  textShadow: '0 2px 18px rgba(0, 0, 0, 0.65)',
                }}
              >
                {isNatureCity
                  ? 'Ambition, planning, and craft aligned into architecture built for real people.'
                  : 'Autonomous flows, connected insight, and sustainable digital foundations.'}
              </p>
            </div>
          </div>

          {/* Subtle transformation phase rail */}
          <div
            style={{
              marginTop: '2.25rem',
              display: 'flex',
              alignItems: 'center',
              gap: 'clamp(0.8rem, 2vw, 1.8rem)',
              fontSize: '0.72rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--evo-white)',
            }}
          >
            <span ref={step1Ref} style={{ fontWeight: 600 }}>
              {fromLabel}
            </span>
            <span style={{ opacity: 0.4 }}>→</span>
            <span ref={step2Ref} style={{ opacity: 0.42 }}>
              {midLabel}
            </span>
            <span style={{ opacity: 0.4 }}>→</span>
            <span ref={step3Ref} style={{ opacity: 0.42 }}>
              {toLabel}
            </span>
          </div>

          <div
            style={{
              marginTop: '1rem',
              width: 'min(420px, 100%)',
              height: '2px',
              background: 'rgba(255, 255, 255, 0.2)',
              overflow: 'hidden',
            }}
            aria-hidden="true"
          >
            <div
              ref={meterRef}
              style={{
                width: '100%',
                height: '100%',
                background: accentColor,
                transformOrigin: 'left',
                transform: 'scaleX(0)',
              }}
            />
          </div>
        </div>
      </div>

      {/* Supplied wide panorama ribbon connecting the complete arc */}
      {showPanoramaRibbon && (
        <div
          style={{
            position: 'relative',
            backgroundColor: '#1E2226',
            borderTop: '1px solid rgba(212, 154, 90, 0.22)',
            borderBottom: '1px solid rgba(212, 154, 90, 0.22)',
            overflow: 'hidden',
          }}
        >
          <div
            className="container"
            style={{
              paddingBlock: '1rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1rem',
              flexWrap: 'wrap',
              fontSize: '0.7rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'rgba(242, 240, 232, 0.72)',
            }}
          >
            <span>The Continuous Horizon</span>
            <span>Nature · Civilisation · Intelligence</span>
          </div>
          <div style={{ width: '100%', aspectRatio: '2400 / 340', minHeight: '140px', overflow: 'hidden' }}>
            <img
              src="/images/evolution-panorama.webp"
              alt="Wide composite panorama showing Nature evolving across a river bridge into a modern City and futuristic Smart skyline"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center',
              }}
              loading="lazy"
            />
          </div>
        </div>
      )}
    </section>
  );
}
