import palettes from './palettes.json';

export const SITE = {
  name: 'Mai Muse Designs',
  tagline: 'Personalized designs, perfected spaces',
  phone: '+1 647-969-6292',
  tel: '+16479696292',
  email: 'info@maimuse.ca',
  street: '419 Rockwell Common',
  city: 'Oakville',
  region: 'ON',
  postal: 'L6H 0R7',
  instagram: 'https://www.instagram.com/maimusedesign/',
  facebook: 'https://www.facebook.com/MaiMuseDesigns/',
  linkedin: 'https://ca.linkedin.com/in/maya-soueileh-11605537',
  areas: ['Oakville', 'Burlington', 'Milton', 'Toronto', 'Markham', 'Richmond Hill'],
  founded: '2011',
};

export type Img = { slug: string; alt: string; w: number; h: number; land?: boolean };
const L = (slug: string, alt: string): Img => ({ slug, alt, w: 1440, h: 960, land: true });
const P = (slug: string, alt: string, h = 1920): Img => ({ slug, alt, w: 1440, h });

export const IMG = {
  reception: L('dental-reception', 'Curved white reception desk with a glowing base, oak-fluted niches and arched black French doors at Crown Dental'),
  desk: L('dental-desk', 'Crown Dental reception seen from the side, with a sputnik chandelier above the curved desk'),
  shelves: L('dental-shelves', 'Backlit oak shelving niches behind the Crown Dental reception desk'),
  corridor: P('dental-corridor', 'Arched corridor with recessed lighting and a black-framed glass door at Crown Dental'),
  lounge: P('dental-lounge', 'Waiting lounge with boucle barrel chairs, brass side tables and tall windows at Crown Dental'),
  loungeGreen: P('dental-lounge-green', 'Lounge seating against a deep green feature wall at Crown Dental'),
  nook: P('dental-nook', 'Boucle daybed with a fur throw beside an LED-lit green wall at Crown Dental'),
  consult: P('dental-consult', 'Consultation room with a sculpted white desk, round stools and a green wall slot light at Crown Dental'),
  operatory: P('dental-operatory', 'Operatory with a halo pendant and white cabinetry at Crown Dental'),
  dining: { slug: 'dining', alt: 'Dining room framed by a wall of black-framed windows, with a linear chandelier and leather chairs', w: 1432, h: 1079, land: true },
  sconce: P('sconce', 'Brass and onyx wall sconce beside a round brass mirror in an ensuite', 1800),
  kitkat: P('kitkat-bath', 'Powder bath with Kit Kat tile, a round black mirror, matte black wall faucet and vessel sink', 1800),
  nursery: P('nursery', 'Seven-tier chandelier with frosted hanging petal glass in a nursery', 1800),
  powder: { slug: 'powder-vis', alt: '3D visualisation of a powder room with a black marble vanity and brass ring mirror', w: 1440, h: 1440 },
  materials: { slug: 'materials', alt: 'Maya reviewing a floor plan on a tablet beside wood, tile and fabric samples', w: 1440, h: 1080, land: true },
  maya: { slug: 'maya-o', alt: 'Maya Soueileh, Principal Designer at Mai Muse Designs', w: 1024, h: 1280 },
} satisfies Record<string, Img>;

export const PROJECTS = [
  {
    slug: 'crown-dental',
    title: 'Crown Dental',
    place: 'Stoney Creek, Ontario',
    year: '2026',
    type: 'Commercial',
    hero: IMG.reception,
    cover: IMG.reception,
    lede: 'A dental clinic that doesn’t feel like one. Warm white, pale oak and soft light replace the cold clinical look.',
    story: [
      'The brief was a clinic where patients relax the moment they walk in. Mai Muse led the design vision, and Dentetris delivered the build.',
      'The reception desk curves to meet you, and a band of light runs under its base. Behind it, fluted oak niches hold backlit shelving, and a pair of arched black French doors frames the view through.',
      'Deep green walls ground the lounge and the consult room. Boucle barrel chairs, brass side tables and halo pendants keep every room soft, so each one feels closer to a hotel suite than a treatment room.',
    ],
    materials: ['Fluted oak', 'Curved solid surface', 'LED cove lighting', 'Boucle upholstery', 'Brushed brass', 'Deep green paint', 'Black-framed glazing'],
    gallery: [IMG.desk, IMG.lounge, IMG.shelves, IMG.loungeGreen, IMG.corridor, IMG.nook, IMG.consult, IMG.operatory],
    credit: 'Design vision: Mai Muse Designs. Build: Dentetris.',
  },
  {
    slug: 'windowed-dining-room',
    title: 'The Windowed Dining Room',
    place: 'Custom home',
    year: '2022',
    type: 'Residential',
    hero: IMG.dining,
    cover: IMG.dining,
    lede: 'A dining room set inside a wall of glass, kept modern and sleek so nothing competes with the trees.',
    story: [
      'With a picturesque, windowed room like this, a modern, pared-back approach was the obvious choice. The black window frames do the drawing, so everything else stays quiet.',
      'A linear chandelier follows the length of the table, and leather chairs and a softly patterned rug layer warmth over the bare architecture. Layering is an art form.',
    ],
    materials: ['Black-framed glazing', 'Linear chandelier', 'Leather dining chairs', 'Tray ceiling', 'Patterned wool rug'],
    gallery: [IMG.dining],
    credit: 'Interior design: Mai Muse Designs.',
  },
  {
    slug: 'brass-onyx-ensuite',
    title: 'Brass & Onyx Ensuite',
    place: 'Private residence',
    year: '2022',
    type: 'Residential',
    hero: IMG.sconce,
    cover: IMG.sconce,
    lede: 'An ensuite finished in warm metal and stone, where the lighting is treated like jewellery.',
    story: [
      'A backlit onyx sconce in a brushed brass frame sits next to a round brass mirror. It’s the kind of detail that makes a bathroom feel finished.',
      'Warm metal, pale stone and soft light, kept simple so the craftsmanship shows.',
    ],
    materials: ['Onyx', 'Brushed brass', 'Round framed mirror', 'Warm white walls'],
    gallery: [IMG.sconce],
    credit: 'Interior design: Mai Muse Designs.',
  },
  {
    slug: 'kit-kat-powder-bath',
    title: 'Kit Kat Powder Bath',
    place: 'Private residence',
    year: '2023',
    type: 'Renovation',
    hero: IMG.kitkat,
    cover: IMG.kitkat,
    lede: 'Minimal Kit Kat tile gives a petite vanity a striking backdrop.',
    story: [
      'In a small room, one material has to carry the design. Here, vertical Kit Kat tile wraps the wall behind a vessel sink. A matte black wall faucet and a round black mirror give it a crisp, graphic edge.',
      'Fresh orchids soften the lines. The room is compact, calm and easy to keep.',
    ],
    materials: ['Kit Kat tile', 'Matte black fixtures', 'Vessel sink', 'Round black mirror'],
    gallery: [IMG.kitkat],
    credit: 'Interior design: Mai Muse Designs.',
  },
  {
    slug: 'petal-chandelier-nursery',
    title: 'Petal Chandelier Nursery',
    place: 'Private residence',
    year: '2022',
    type: 'Residential',
    hero: IMG.nursery,
    cover: IMG.nursery,
    lede: 'Who says a child’s room can’t be glamorous? A seven-tier chandelier of frosted petal glass.',
    story: [
      'The whole room is built around one statement piece: seven tiers of frosted hanging petals that catch the daylight and glow at night.',
      'Everything around it stays soft and neutral, so the light is the room’s jewellery.',
    ],
    materials: ['Frosted petal glass', 'Brass canopy', 'Soft neutral walls'],
    gallery: [IMG.nursery],
    credit: 'Interior design: Mai Muse Designs.',
  },
].map((p) => ({ ...p, palette: (palettes as Record<string, string[]>)[p.slug] ?? [] }));

export const CHAPTERS = [
  {
    no: 'I',
    title: 'Plan',
    items: ['Space planning', 'Technical drawings'],
    text: 'Every project starts with how you live. Maya measures, studies the flow, and draws the floor plan and technical sets that builders and trades work from.',
    img: IMG.materials,
  },
  {
    no: 'II',
    title: 'Visualise',
    items: ['3D & 2D visuals', 'Material & colour selection'],
    text: 'Before anything is ordered, you see the room. Realistic 3D drawings and curated sample boards turn finishes, colours and textures into decisions you can make with confidence.',
    img: IMG.powder,
    note: 'Shown: a 3D visualisation from the studio.',
  },
  {
    no: 'III',
    title: 'Detail',
    items: ['Custom millwork & vanities', 'Hardware & finishes', 'Lighting'],
    text: 'Millwork, vanities, hardware and lighting are designed for the room rather than picked from a catalogue. These are the details people remember.',
    img: IMG.shelves,
  },
  {
    no: 'IV',
    title: 'Deliver',
    items: ['Home decor & accessories', 'Project management'],
    text: 'Furniture sourcing, styling and project management bring it home. Maya coordinates trades, deliveries and installation so the result matches the drawing.',
    img: IMG.lounge,
  },
];

export const CLIENTS = ['Duka', 'The Village Bronte', 'Trubuild', 'Fenix Group of Companies', 'STS Homes', 'SQVIS'];
