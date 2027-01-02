/* ============================================================
   Sketch Artist Portfolio — Aditiya Samaddar
   Focused on pencil, charcoal, graphite, and fine-line ink
   sketching. Swap in real sketch scans, sizes, and contact
   info directly here whenever ready.
   ============================================================ */

export interface FlagshipProject {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  world: 'nature' | 'city' | 'smart';
  accent: string;
  image: string;
  imageAlt: string;
  problem: string;
  approach: string;
  delivered: string;
  outcome: string;
  originalDescription: string;
  capabilities: string[];
  originalNote: string;
}

export interface ArchiveProject {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  accent: string;
}

export interface HackathonItem {
  id: string;
  title: string;
  award: string;
  description: string;
  accent: string;
}

export interface CertItem {
  title: string;
  focus: string;
}

export const OWNER = {
  name: 'Aditiya Samaddar',
  handle: 'aditiya.samaddar',
  email: 'banerjeeshubham00@gmail.com',
  githubUrl: 'https://github.com/Sankho1769',
  repoUrl: 'https://github.com/Sankho1769/3D-Portfolio',
  legacyRoomUrl: '/portfolio-room.html',
  brand: 'ADITIYA SAMADDAR',
  tagline: 'Pencil · Charcoal · Ink',
};

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: 'medical-app',
    index: '02',
    title: 'Botanical & Structure',
    subtitle: 'Fine-Liner & Graphite Sketch',
    world: 'nature',
    accent: '#2C8790',
    image: '/images/ink-medical-pavilion.webp',
    imageAlt:
      'Fine-line ink and pencil sketch of an arched timber pavilion above still water framed by delicate blossoms',
    problem:
      'Balancing delicate organic petals against crisp straight timber geometry on a single sketchbook sheet.',
    approach:
      'Light HB construction lines refined with fine-liner ink hatching, feathered graphite shading, and open cream paper.',
    delivered:
      'A calm architectural-and-botanical sketch study capturing proportion, stillness, and light.',
    outcome:
      'Featured sketch slot. Ready to pair with high-resolution scan, paper GSM, pencil grades, and dimensions.',
    originalDescription:
      'Timber pavilions, still water, and fragile blossoms sketched by hand — capturing calm harmony between architecture and nature.',
    capabilities: ['Fine-Liner Sketch', 'Graphite Shading', 'Botanical Study', 'Negative Space'],
    originalNote:
      'Curated sketch series slot for Aditiya Samaddar — update with original sketch scans, dimensions, and commission availability.',
  },
  {
    id: 'gamified-learning',
    index: '04',
    title: 'Architectures of Wonder',
    subtitle: 'Perspective & Pencil Study',
    world: 'city',
    accent: '#D7433B',
    image: '/images/ink-learning-library.webp',
    imageAlt:
      'Detailed pencil and ink perspective sketch of a spiraling library atrium around a giant central tree',
    problem:
      'Pulling the viewer upward through sweeping curved balconies while keeping every contour light and breathable.',
    approach:
      'Constructed with multi-point perspective guides, crisp ink outlines, and layered pencil cross-hatching around a central tree.',
    delivered:
      'An expansive interior perspective sketch celebrating patience, scale, and imagination.',
    outcome:
      'Featured sketch slot. Ready to pair with final artwork photography and framing details.',
    originalDescription:
      'Sweeping spiral interiors, sunlit domes, and living trees sketched from vanishing points to invite slow wandering.',
    capabilities: ['Perspective Drawing', 'Cross-Hatching', 'Light & Depth', 'Pencil Values'],
    originalNote:
      'Curated sketch series slot for Aditiya Samaddar — update with original sketch scans, dimensions, and commission availability.',
  },
  {
    id: 'women-safety',
    index: '01',
    title: 'Charcoal Nocturnes',
    subtitle: 'Charcoal & White-Ink Night Sketches',
    world: 'smart',
    accent: '#E62E6B',
    image: '/images/ink-safety-night.webp',
    imageAlt:
      'High-contrast charcoal night sketch of a riverside walkway and bridge illuminated by glowing magenta accents',
    problem:
      'Holding mood, quiet reflection, and depth inside deep velvety charcoal shadow.',
    approach:
      'Dark charcoal ground lifted with fine white contour lines, subtle blending, and solitary glowing light accents.',
    delivered:
      'A dramatic night-sketch series exploring quiet pathways, bridges, and nocturnal warmth.',
    outcome:
      'Featured sketch slot. Ready to pair with original artwork photography, size, and collector notes.',
    originalDescription:
      'High-contrast charcoal night sketches exploring reflections, quiet walkways, and solitary light against deep shadow.',
    capabilities: ['Charcoal Sketching', 'Chiaroscuro', 'Night Values', 'Highlight Accents'],
    originalNote:
      'Curated sketch series slot for Aditiya Samaddar — update with original sketch scans, dimensions, and commission availability.',
  },
];

export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    id: 'morning-ridge',
    index: '01',
    title: 'Morning Mist Over Pine',
    category: 'Landscape',
    description:
      'Soft graphite strokes tracing mountain ridges receding quietly into pale sketchbook paper.',
    accent: '#385E4A',
  },
  {
    id: 'bridge-reflection',
    index: '02',
    title: 'Arches at Dusk',
    category: 'Architecture',
    description:
      'Stone bridge spans drawn in crisp fine-liner with rippled reflections beneath a vermilion sun.',
    accent: '#D7433B',
  },
  {
    id: 'drifting-petals',
    index: '03',
    title: 'Drifting Blossom Study',
    category: 'Botanical',
    description:
      'Delicate branch gesture balancing loose contour lines and pale sketched petals.',
    accent: '#D7433B',
  },
  {
    id: 'midnight-promenade',
    index: '04',
    title: 'Lanterns by the Quay',
    category: 'Charcoal',
    description:
      'Deep charcoal walkway lifted with bright kneaded-eraser highlights and glowing reflections.',
    accent: '#E62E6B',
  },
  {
    id: 'canopy-sketch',
    index: '05',
    title: 'Gnarled Pine & Wind',
    category: 'Ink Sketch',
    description:
      'Expressive dry-pen bark textures framing distant quiet hills and birds in flight.',
    accent: '#171717',
  },
  {
    id: 'sky-garden',
    index: '06',
    title: 'Towers Woven with Leaf',
    category: 'Architecture',
    description:
      'Imaginative future spires sketched in fine line with terraced greenery and soft teal guide arcs.',
    accent: '#2C8790',
  },
  {
    id: 'still-lagoon',
    index: '07',
    title: 'Ripples Beneath Timber',
    category: 'Graphite',
    description:
      'Horizontal 2B pencil hatching capturing light dissolving gently across shallow dawn water.',
    accent: '#2C8790',
  },
  {
    id: 'atelier-curve',
    index: '08',
    title: 'Horizon Line Sketch',
    category: 'Ink Sketch',
    description:
      'Rapid contour study distilling skyline silhouettes down to essential expressive strokes.',
    accent: '#171717',
  },
  {
    id: 'spiral-stair',
    index: '09',
    title: 'Under the Glass Dome',
    category: 'Architecture',
    description:
      'Radial perspective study following curving balustrades up toward filtered daylight.',
    accent: '#C9662B',
  },
  {
    id: 'wild-ferns',
    index: '10',
    title: 'Shoreline Reeds',
    category: 'Botanical',
    description:
      'Contour pencil study of wind-swept grasses rendered in alternating nib weights.',
    accent: '#385E4A',
  },
  {
    id: 'blue-hour',
    index: '11',
    title: 'Solitary Crossing',
    category: 'Charcoal',
    description:
      'Minimal dark charcoal drawing centering a single illuminated footbridge in deep quiet.',
    accent: '#E62E6B',
  },
  {
    id: 'paper-clouds',
    index: '12',
    title: 'Drift & Horizon',
    category: 'Graphite',
    description:
      'Feather-light shading framing generous untouched paper for calm visual breathing room.',
    accent: '#77746E',
  },
];

export const HACKATHONS: HackathonItem[] = [
  {
    id: 'milestone-observation',
    title: 'Gesture & Line',
    award: 'Step 01 · Observation',
    description:
      'Loose thumbnail sketches capturing movement, rhythm, and raw emotion before any detail.',
    accent: '#D7433B',
  },
  {
    id: 'milestone-tonal',
    title: 'Value & Shading',
    award: 'Step 02 · Contrast',
    description:
      'Building depth through graphite grades, cross-hatching, blending stumps, and clean highlights.',
    accent: '#D7433B',
  },
  {
    id: 'milestone-space',
    title: 'Perspective & Scale',
    award: 'Step 03 · Structure',
    description:
      'Anchoring arches, rooms, skylines, and natural paths with balanced vanishing points.',
    accent: '#D7433B',
  },
  {
    id: 'milestone-palette',
    title: 'Subtle Accents',
    award: 'Step 04 · Emphasis',
    description:
      'Adding a single whisper of vermilion, rose, or teal to draw the eye where the story breathes.',
    accent: '#D7433B',
  },
  {
    id: 'milestone-voice',
    title: 'Final Sheet',
    award: 'Step 05 · Signature Finish',
    description:
      'Refining every contour, signing the margin, and preserving each sketch for framing or print.',
    accent: '#D7433B',
  },
];

export const CERTIFICATIONS: CertItem[] = [
  { title: 'Graphite Pencils (2H–8B)', focus: 'Tonal Range' },
  { title: 'Compressed & Vine Charcoal', focus: 'Bold Shadows' },
  { title: 'Fine-Liner Ink Pens', focus: 'Crisp Linework' },
  { title: 'Dip Pen & India Ink', focus: 'Expressive Strokes' },
  { title: 'Cross-Hatching & Stippling', focus: 'Texture & Depth' },
  { title: 'Kneaded & Precision Erasers', focus: 'Light Highlights' },
  { title: 'Blending Stumps & Tissue', focus: 'Soft Gradients' },
  { title: 'Sketchbook Composition', focus: 'Thumbnailing' },
  { title: 'Perspective & Proportion', focus: 'Architectural Lines' },
  { title: 'Botanical & Nature Sketching', focus: 'Organic Form' },
  { title: 'Heavyweight Cotton Paper', focus: 'Archival Surface' },
  { title: 'Fixative & Archival Framing', focus: 'Finished Works' },
];
