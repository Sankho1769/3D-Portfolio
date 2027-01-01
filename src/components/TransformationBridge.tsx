import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface TransformationBridgeProps {
  id?: string;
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
  const meterRef = useRef<HTMLDivElement>(null);
  const step1Ref = useRef<HTMLSpanElement>(null);
  const step2Ref = useRef<HTMLSpanElement>(null);
  const step3Ref = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      if (midLayerRef.current) midLayerRef.current.style.opacity = '1';
      if (toLayerRef.current) toLayerRef.current.style.opacity = '0';
      return;
    }

    const mm = gsap.matchMedia();

    // Desktop & Tablet: Pinned cinematic camera-dissolve transformation (zero hard seam!)
    mm.add('(min-width: 821px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: '+=190%',
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Layer 1 (origin) pushes gently forward
      tl.fromTo(
        fromImgRef.current,
        { scale: 1.06, xPercent: 0 },
        { scale: 1.15, xPercent: -1.8, ease: 'none', duration: 0.6 },
        0,
      )
        // Layer 2 (bridge world) dissolves seamlessly in with atmospheric depth zoom
        .fromTo(
          midLayerRef.current,
          { opacity: 0 },
          { opacity: 1, ease: 'power1.inOut', duration: 0.42 },
          0.12,
        )
        .fromTo(
          midImgRef.current,
          { scale: 1.14, xPercent: 1.5 },
          { scale: 1.04, xPercent: -1.2, ease: 'none', duration: 0.9 },
          0.08,
        )
        // Layer 3 (destination world) emerges seamlessly over the bridge
        .fromTo(
          toLayerRef.current,
          { opacity: 0 },
          { opacity: 1, ease: 'power1.inOut', duration: 0.42 },
          0.54,
        )
        .fromTo(
          toImgRef.current,
          { scale: 1.12, xPercent: -1.2 },
          { scale: 1.02, xPercent: 0, ease: 'none', duration: 0.46 },
          0.54,
        )
        // Progress hairline across bottom of stage
        .fromTo(
          meterRef.current,
          { scaleX: 0 },
          { scaleX: 1, ease: 'none', duration: 1 },
          0,
        )
        // Stage phase indicator highlights
        .to(step1Ref.current, { opacity: 0.42, duration: 0.2 }, 0.3)
        .to(step2Ref.current, { opacity: 1, duration: 0.2 }, 0.3)
        .to(step2Ref.current, { opacity: 0.42, duration: 0.2 }, 0.68)
        .to(step3Ref.current, { opacity: 1, duration: 0.2 }, 0.68)
        // Gentle editorial text lift near end
        .fromTo(
          textRef.current,
          { y: 0 },
          { y: -18, ease: 'none', duration: 1 },
          0,
        );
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
  }, []);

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
        <div
          ref={midLayerRef}
          className="transform-layer"
          style={{ zIndex: 2, opacity: 0 }}
        >
          <picture>
            <source media="(max-width: 768px)" srcSet={midImageSm} />
            <img ref={midImgRef} src={midImage} alt={midAlt} loading="lazy" />
          </picture>
        </div>

        {/* Layer 3: Destination World */}
        <div
          ref={toLayerRef}
          className="transform-layer"
          style={{ zIndex: 3, opacity: 0 }}
        >
          <picture>
            <source media="(max-width: 768px)" srcSet={toImageSm} />
            <img ref={toImgRef} src={toImage} alt={toAlt} loading="lazy" />
          </picture>
        </div>

        {/* Soft cinema gradient veil keeping imagery luminous & headline razor-sharp */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 4,
            pointerEvents: 'none',
            background: `linear-gradient(to bottom, ${tintStart} 0%, rgba(0,0,0,0.18) 20%, rgba(0,0,0,0.14) 58%, rgba(5,16,22,0.78) 88%, ${tintEnd} 100%)`,
          }}
        />

        {/* Editorial Title Overlay */}
        <div
          className="container"
          ref={textRef}
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 5,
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
          <h2
            className="display-title"
            style={{
              fontSize: 'var(--text-scene)',
              color: 'var(--evo-white)',
              maxWidth: '16ch',
              textShadow: '0 8px 34px rgba(0, 0, 0, 0.6)',
            }}
          >
            {titleLine1} <span className="display-italic">{titleItalic}</span>
          </h2>
          <p
            className="scene-lead"
            style={{
              marginTop: '1rem',
              color: 'rgba(248, 250, 248, 0.92)',
              textShadow: '0 2px 18px rgba(0, 0, 0, 0.65)',
            }}
          >
            {caption}
          </p>

          {/* Subtle transformation phase rail */}
          <div
            style={{
              marginTop: '2rem',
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

      {/* Optional supplied wide panorama ribbon connecting the complete arc */}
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
