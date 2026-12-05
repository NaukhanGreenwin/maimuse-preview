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
  heroFoyer: { slug: 'hero-foyer', alt: 'Grand ivory entrance hall with a sweeping curved plaster staircase, a tiered brass and alabaster ring chandelier, a backlit honey onyx wall, fluted oak arches and a Calacatta marble floor', w: 1920, h: 1088, land: true },
  reception: L('dental-reception', 'Curved white reception desk with a glowing base, oak-fluted niches and arched black French doors at Crown Dental'),
  desk: L('dental-desk', 'Crown Dental reception seen from the side, with a sputnik chandelier above the curved desk'),
  shelves: L('dental-shelves', 'Backlit oak shelving niches behind the Crown Dental reception desk'),
  corridor: P('dental-corridor', 'Arched corridor with recessed lighting and a black-framed glass door at Crown Dental'),
  lounge: P('dental-lounge', 'Waiting lounge with boucle barrel chairs, brass side tables and tall windows at Crown Dental'),
  loungeGreen: P('dental-lounge-green', 'Lounge seating against a deep green feature wall at Crown Dental'),
  nook: P('dental-nook', 'Boucle daybed with a fur throw beside an LED-lit green wall at Crown Dental'),
  consult: P('dental-consult', 'Consultation room with a sculpted white desk, round stools and a green wall slot light at Crown Dental'),
  operatory: P('dental-operatory', 'Operatory with a halo pendant and white cabinetry at Crown Dental'),
  operatory2: P('dental-operatory-2', 'Operatory with a halo pendant, round mirror and white millwork at Crown Dental'),
  operatory3: P('dental-operatory-3', 'Treatment chair beside full-height white cabinetry at Crown Dental'),
  sterilisation: P('dental-sterilisation', 'White lacquered cabinetry behind a black-framed glass door at Crown Dental'),
  washroom: P('dental-washroom', 'Accessible washroom with an arched mirror and brushed fixtures at Crown Dental'),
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
    tags: ['commercial', 'clinics'],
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
    gallery: [IMG.desk, IMG.lounge, IMG.shelves, IMG.loungeGreen, IMG.corridor, IMG.nook, IMG.consult, IMG.operatory, IMG.operatory2, IMG.sterilisation, IMG.operatory3, IMG.washroom],
    credit: 'Design vision: Mai Muse Designs. Build: Dentetris.',
  },
  {
    slug: 'windowed-dining-room',
    tags: ['residential', 'custom-homes', 'dining'],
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
    tags: ['residential', 'baths'],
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
    tags: ['residential', 'baths', 'renovations'],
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
    tags: ['residential', 'nurseries', 'lighting'],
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

export const FILTERS: [string, string][] = [['all', 'All'], ['residential', 'Residential'], ['commercial', 'Commercial'], ['baths', 'Baths'], ['nurseries', 'Nurseries'], ['dining', 'Dining']];

export const SERVICES = [
  {
    slug: 'residential-interior-design', title: 'Residential interior design', short: 'Full design service for the home',
    lede: 'Luxury home full design service, from the floor plan to the last accessory, led by Maya from first meeting to final styling.',
    body: ['Mai Muse Designs focuses on style, originality and function, with attention to details, layouts and finishes no matter the type of project.', 'Maya plans the space, draws it, selects every material and finish, and stays on the project until the room is styled and lived in.'],
    items: ['Space planning', 'Technical drawings', 'Material & colour selection', 'Lighting', 'Home decor & accessories'],
    imgs: [IMG.sconce, IMG.nursery, IMG.kitkat], projects: ['brass-onyx-ensuite', 'petal-chandelier-nursery', 'kit-kat-powder-bath'],
  },
  {
    slug: 'custom-homes', title: 'Custom homes & new builds', short: 'Interiors for custom homes, alongside the builder',
    lede: 'Custom-home interiors across Oakville and the GTA, drawn and specified so builders and trades can work straight from the set.',
    body: ['“Experience luxury living at its finest with this custom home designed by Mai Muse Designs. From start to finish, every detail was carefully crafted.” (Mai Muse on Instagram)', 'Maya has worked with builders and developers including Duka, The Village Bronte, Trubuild, Fenix Group of Companies, STS Homes and SQVIS.'],
    items: ['Technical drawings for trades', 'Custom millwork & vanities', 'Hardware & finishes', 'Lighting plans', 'Site coordination'],
    imgs: [IMG.dining, IMG.sconce], projects: ['windowed-dining-room', 'brass-onyx-ensuite'],
  },
  {
    slug: 'renovations', title: 'Renovations', short: 'Redesigns that manage every detail',
    lede: 'Managing every detail of your renovation or redesign, and optimising layouts for beauty and efficiency.',
    body: ['Her own words: “Creating timeless, functional designs tailored to your needs. Managing every detail of your renovation or redesign. Optimizing layouts for beauty and efficiency.”', 'Small rooms get the same care as whole floors: in the Kit Kat powder bath, one tile carries the whole design.'],
    items: ['Layout optimisation', 'Material & finish selection', 'Custom vanities', 'Project management', 'Budget-conscious solutions'],
    imgs: [IMG.kitkat, IMG.materials], projects: ['kit-kat-powder-bath'],
  },
  {
    slug: 'commercial-interiors', title: 'Commercial interiors', short: 'Clinics and workplaces that feel warm',
    lede: 'Commercial spaces that move away from cold, clinical environments into something warm, refined and intentional.',
    body: ['At Crown Dental in Stoney Creek, Mai Muse led the design vision and Dentetris delivered the build: reception, lounge, consult room and operatories.', 'Deep green walls, boucle, brass and soft cove lighting make a clinic feel closer to a hotel suite than a treatment room.'],
    items: ['Space planning for clinics', 'Reception & lounge design', 'Lighting & millwork', 'Finishes for heavy use', 'Builder coordination'],
    imgs: [IMG.reception, IMG.loungeGreen, IMG.consult, IMG.operatory2], projects: ['crown-dental'],
  },
  {
    slug: 'furnishing-styling', title: 'Furnishing, styling & sourcing', short: 'Furniture sourcing, decor and the final styling',
    lede: 'Furniture sourcing, decor and accessories that finish the room, coordinated through delivery and installation.',
    body: ['Selecting the perfect materials, finishes and furnishings, and ensuring a seamless and stress-free design experience (from her own service list).', 'Statement lighting is treated like jewellery: a seven-tier petal chandelier in a nursery, a brass and onyx sconce in an ensuite.'],
    items: ['Furniture sourcing', 'Home decor & accessories', 'Statement lighting', 'Delivery & installation coordination', 'Final styling'],
    imgs: [IMG.nursery, IMG.lounge], projects: ['petal-chandelier-nursery', 'crown-dental'],
  },
  {
    slug: '3d-visualisation', title: '3D visualisation', short: 'See the room before anything is ordered',
    lede: 'Realistic 3D and 2D drawings, so you can see the room and decide with confidence before anything is ordered.',
    body: ['“Empowering our clients with detailed drawings to envision their dream space.” (Mai Muse on Instagram)', 'Maya works in AutoCAD and SketchUp, pairing visuals with curated sample boards of wood, tile and fabric.'],
    items: ['3D renderings', '2D plans & elevations', 'Sample boards', 'Material & colour studies'],
    imgs: [IMG.powder, IMG.materials], projects: [], note: 'The powder room shown is a 3D visualisation from the studio, not a photograph of built work.',
  },
];

export const PROCESS = [
  { no: '01', title: 'Consultation', text: 'A first conversation about how you live or work, what the space needs to do, timing and budget. Mai Muse offers budget-conscious solutions as well as full luxury service.' },
  { no: '02', title: 'Space planning & drawings', text: 'Maya measures, studies the flow and draws the floor plan and technical sets that builders and trades work from.' },
  { no: '03', title: 'Visuals & selections', text: 'Realistic 3D drawings and curated sample boards turn finishes, colours and textures into clear decisions.' },
  { no: '04', title: 'Details', text: 'Custom millwork, vanities, hardware and lighting are designed for the room rather than picked from a catalogue.' },
  { no: '05', title: 'Project management', text: 'Maya coordinates trades, orders and deliveries, controlling quality, timing and cost along the way.' },
  { no: '06', title: 'Final styling', text: 'Furniture, decor and accessories go in, and the room is styled so it is ready to live in on reveal day.' },
];

export const JOURNAL = [
  { date: '2026-04-22', title: 'This doesn’t look like a dental clinic', by: 'Dentetris, with @maimusedesign', url: 'https://www.instagram.com/dentetris/reel/DXclww8Au8x/', text: 'A space designed and built to shift the experience, moving away from cold, clinical environments into something warm, refined and intentional. Mai Muse led the design vision behind the space.', img: IMG.lounge, project: 'crown-dental' },
  { date: '2025-01-17', title: 'How we bring your vision to life', by: '@maimusedesign', url: 'https://www.instagram.com/maimusedesign/p/DE773idJS3B/', text: 'Creating timeless, functional designs tailored to your needs, managing every detail of your renovation or redesign, optimising layouts, and selecting the perfect materials, finishes and furnishings.', img: IMG.materials },
  { date: '2024-07-17', title: 'Transform your foyer with a chandelier', by: '@maimusedesign', url: 'https://www.instagram.com/maimusedesign/reel/C9i8FDwtxhH/', text: 'A chandelier in your foyer isn’t just a light fixture. It’s a statement piece that sets the tone for the entire home.', img: IMG.nursery },
  { date: '2024-01-26', title: 'Detailed drawings to envision the space', by: '@maimusedesign', url: 'https://www.instagram.com/maimusedesign/p/C2lIzcBLenT/', text: 'Empowering clients with detailed drawings to envision their dream space. A 3D visualisation of a powder room with a black marble vanity and brass ring mirror.', img: IMG.powder },
  { date: '2023-01-11', title: 'Kit Kat tiles for a petite vanity', by: '@maimusedesign', url: 'https://www.instagram.com/maimusedesign/p/CnSM86KJP7a/', text: 'The minimalist style of the Kit Kat tiles creates a visually striking setting for the petite vanity in our client’s bathroom.', img: IMG.kitkat, project: 'kit-kat-powder-bath' },
  { date: '2022-11-15', title: 'A glamorous nursery', by: '@maimusedesign', url: 'https://www.instagram.com/maimusedesign/p/Ck_S1EqrEC3/', text: 'Who says a child’s room can’t be glamorous? Seven tiers of frosted hanging petals.', img: IMG.nursery, project: 'petal-chandelier-nursery' },
  { date: '2022-07-12', title: 'Reveal day: the master ensuite', by: '@maimusedesign', url: 'https://www.instagram.com/maimusedesign/reel/Cf67k2JlqEM/', text: 'We finally see it all come to life. The master en-suite design is complete and ready for our client to enjoy.', img: IMG.sconce },
  { date: '2022-06-22', title: 'Brass and onyx', by: '@maimusedesign', url: 'https://www.instagram.com/maimusedesign/p/CfHm9pXJXb_/', text: 'A modern sconce on the bathroom wall, in brass and onyx.', img: IMG.sconce, project: 'brass-onyx-ensuite' },
  { date: '2022-03-18', title: 'Layers is an art form', by: '@maimusedesign', url: 'https://www.instagram.com/maimusedesign/p/CbQ6KlOLjqx/', text: 'In a picturesque, windowed room like this, taking a modern and sleek approach to designing a dining room is a no-brainer.', img: IMG.dining, project: 'windowed-dining-room' },
];
