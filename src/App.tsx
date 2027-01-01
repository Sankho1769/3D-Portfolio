import { useEffect, useState } from 'react';
import { Navbar, type WorldId } from './components/Navbar';
import { OpeningScene } from './components/OpeningScene';
import { BeginningScene } from './components/BeginningScene';
import { TransformationBridge } from './components/TransformationBridge';
import { CityScene } from './components/CityScene';
import { ServicesScene } from './components/ServicesScene';
import { ProcessScene } from './components/ProcessScene';
import { WorkScene } from './components/WorkScene';
import { RecognitionAndWhyScene } from './components/RecognitionAndWhyScene';
import { ContactScene } from './components/ContactScene';
import { CaseStudyModal } from './components/CaseStudyModal';
import type { FlagshipProject } from './data/portfolio';

const SECTION_WORLD_MAP: Record<string, { nav: string; world: WorldId }> = {
  home: { nav: 'home', world: 'nature' },
  about: { nav: 'about', world: 'nature' },
  'transform-nature-city': { nav: 'about', world: 'city' },
  city: { nav: 'services', world: 'city' },
  services: { nav: 'services', world: 'city' },
  process: { nav: 'process', world: 'city' },
  smart: { nav: 'work', world: 'smart' },
  work: { nav: 'work', world: 'smart' },
  why: { nav: 'work', world: 'smart' },
  contact: { nav: 'contact', world: 'smart' },
};

export function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [activeWorld, setActiveWorld] = useState<WorldId>('nature');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedProject, setSelectedProject] = useState<FlagshipProject | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = Object.keys(SECTION_WORLD_MAP);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id;
          const mapped = SECTION_WORLD_MAP[id];
          if (mapped) {
            setActiveSection(mapped.nav);
            setActiveWorld(mapped.world);
          }
        }
      },
      { rootMargin: '-30% 0px -45% 0px', threshold: [0.05, 0.2, 0.45] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="grain-overlay" aria-hidden="true" />

      <Navbar
        activeSection={activeSection}
        activeWorld={activeWorld}
        scrollProgress={scrollProgress}
      />

      <main id="main-content">
        {/* Scene 01 — Opening Experience (Nature World) */}
        <OpeningScene />

        {/* Scene 02 — The Beginning (About & Beliefs) */}
        <BeginningScene />

        {/* Scene 03 — The Transformation (Nature → City Horizontal Kinetic Stage + Evolution Panorama) */}
        <TransformationBridge
          id="transform-nature-city"
          mode="nature-to-city"
          kicker="Scene 03 · The Transformation"
          titleLine1="Paths become"
          titleItalic="bridges."
          caption="As you scroll, untouched mountain forest and mist give way organically to stone promenades, arches, and a rising golden-hour skyline."
          fromLabel="Untouched Nature"
          midLabel="First Settlements"
          toLabel="Modern City"
          fromImage="/images/nature-world-hero.webp"
          fromImageSm="/images/nature-world-hero-sm.webp"
          midImage="/images/transition-nature-to-city.webp"
          midImageSm="/images/transition-nature-to-city-sm.webp"
          toImage="/images/city-world-hero.webp"
          toImageSm="/images/city-world-hero-sm.webp"
          fromAlt="Untouched sunrise mountain forest and waterfall"
          midAlt="Seamless transition from mountain waterfall and forest trails into stone promenades, bridge, and rising skyline"
          toAlt="Modern golden-hour riverside city skyline with concrete arch bridge"
          accentColor="#E8B87D"
          tintStart="#0D2319"
          tintEnd="#1E2226"
          showPanoramaRibbon
        />

        {/* Scene 04 — The City (Challenges, Solutions, Value) */}
        <CityScene />

        {/* Scene 05 — Our Services (Outcomes-First Interactive Pillars) */}
        <ServicesScene />

        {/* Scene 06 — Our Process (7-Stage Scroll-Drawn Journey) */}
        <ProcessScene />

        {/* Scene 07 — Smart Evolution (City → Smart Kinetic Globe & Maglev Stage) */}
        <TransformationBridge
          id="smart"
          mode="city-to-smart"
          kicker="Scene 07 · Smart Evolution"
          titleLine1="Architecture learns to"
          titleItalic="connect."
          caption="Warm urban concrete transforms smoothly into biophilic towers, silent elevated transit, clean energy, and calm electric-cyan intelligence."
          fromLabel="Modern City"
          midLabel="Biophilic Transition"
          toLabel="Smart Future"
          fromImage="/images/city-world-hero.webp"
          fromImageSm="/images/city-world-hero-sm.webp"
          midImage="/images/transition-city-to-smart.webp"
          midImageSm="/images/transition-city-to-smart-sm.webp"
          toImage="/images/smart-world-hero.webp"
          toImageSm="/images/smart-world-hero-sm.webp"
          fromAlt="Golden sunset riverside modern skyline"
          midAlt="Seamless transition from warm sunset skyline into terraced green towers and cyan twilight smart city"
          toAlt="Futuristic sustainable biophilic smart city glowing with cyan light arcs"
          accentColor="#76DCE5"
          tintStart="#12212B"
          tintEnd="#051824"
        />

        {/* Scene 08 — Our Work (3 Flagship Full-Bleed Worlds + 12 Archive Projects) */}
        <WorkScene onSelectFlagship={setSelectedProject} />

        {/* Scene 09 — Why Choose Us + Hackathons & Certifications */}
        <RecognitionAndWhyScene />

        {/* Scene 10 — Contact (Smart World Finale) */}
        <ContactScene />
      </main>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
