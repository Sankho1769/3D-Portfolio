import { useEffect, useState } from 'react';
import { InkNav } from './components/InkNav';
import { SeaHeroScene } from './components/SeaHeroScene';
import { JourneyStage } from './components/JourneyStage';
import { FlagshipSafety } from './components/FlagshipSafety';
import { FlagshipMedical } from './components/FlagshipMedical';
import { FlagshipStudioMonitor } from './components/FlagshipStudioMonitor';
import { FlagshipLearning } from './components/FlagshipLearning';
import { ArchiveTrailScene } from './components/ArchiveTrailScene';
import { HackathonAscentScene } from './components/HackathonAscentScene';
import { SeaContactFinale } from './components/SeaContactFinale';
import { ProjectNoteModal, type ModalProject } from './components/ProjectNoteModal';

const NAV_MAP: Record<string, string> = {
  home: 'home',
  about: 'about',
  work: 'work',
  medical: 'work',
  studio: 'work',
  learning: 'work',
  archive: 'work',
  awards: 'awards',
  contact: 'contact',
};

export function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isDarkBg, setIsDarkBg] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [modalItem, setModalItem] = useState<ModalProject | null>(null);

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
    const ids = Object.keys(NAV_MAP);
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id;
          setActiveSection(NAV_MAP[id] || 'home');
          setIsDarkBg(id === 'work');
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] },
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="paper-grain" aria-hidden="true" />
      <InkNav activeSection={activeSection} isDarkBg={isDarkBg} scrollProgress={scrollProgress} />

      <main>
        {/* 00:00 — Opening Sea, Rising Coral Sun, Parting Mountains & Gliding Sailboat */}
        <SeaHeroScene />

        {/* 00:04 → 00:21 — Pinned Horizon: Lighthouse Beam → Passing Train & Skyline → Spinning Globe & Satellite */}
        <JourneyStage />

        {/* 00:22 — Dark Ink Slash & Magenta SOS Radar: Women Safety App */}
        <FlagshipSafety onOpen={(data) => setModalItem({ kind: 'flagship', data })} />

        {/* 00:28 — Warm Cream Botanical Pavilion & Live ECG: Medical Application */}
        <FlagshipMedical onOpen={(data) => setModalItem({ kind: 'flagship', data })} />

        {/* 00:40 — Cool City Skyline & Zooming Interactive Monitor: AI Analytics Studio */}
        <FlagshipStudioMonitor onOpenArchive={(data) => setModalItem({ kind: 'archive', data })} />

        {/* 00:55 — Warm Cream Stacking Quest Tower: Gamified Learning Platform */}
        <FlagshipLearning onOpen={(data) => setModalItem({ kind: 'flagship', data })} />

        {/* 01:08 → 01:22 — Sage Watercolor Rolling Hills: 12 Archive Builds Trail */}
        <ArchiveTrailScene onOpen={(data) => setModalItem({ kind: 'archive', data })} />

        {/* 01:24 → 01:48 — Monochrome Ink Mountain & Bridge Ascent: 5 Hackathons + Summit Trophy + 12 Certs */}
        <HackathonAscentScene />

        {/* 01:50 — Calm Pull-Back Sea Contact Finale */}
        <SeaContactFinale />
      </main>

      <ProjectNoteModal item={modalItem} onClose={() => setModalItem(null)} />
    </>
  );
}
