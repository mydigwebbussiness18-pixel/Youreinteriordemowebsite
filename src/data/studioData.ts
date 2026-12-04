export const STUDIO_IMAGES = {
  livingAfter: '/src/assets/images/jd_hero_living_after_1796403511543.jpg',
  livingBeforeShell: '/src/assets/images/jd_living_before_shell_1796403511691.jpg',
  bedroom: '/src/assets/images/jd_luxury_bedroom_1796403512442.jpg',
  kitchen: '/src/assets/images/jd_modular_kitchen_1796403513693.jpg',
  salon: '/src/assets/images/jd_boutique_salon_1796403514626.jpg',
  office: '/src/assets/images/jd_executive_office_1796403515145.jpg',
} as const;

export const STUDIO_CONTACT = {
  businessName: 'JD Studio',
  founder: 'Jinal Desai',
  role: 'Founder & Principal Designer',
  phoneDisplay: '+91 89055 39431',
  phoneTel: 'tel:+918905539431',
  whatsappUrl: 'https://wa.me/918905539431',
  whatsappNumber: '918905539431',
  instagramUrl: 'https://www.instagram.com/_jd.studio__/',
  instagramHandle: '@_jd.studio__',
  mapsUrl: 'https://maps.app.goo.gl/Gtn2HLLnRso7xdUd6',
  serviceCoverage: ['Ahmedabad', 'Rajkot', 'Across Gujarat'],
} as const;

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: 'Residential' | 'Commercial' | 'Advisory & Craft';
  description: string;
  highlights: string[];
  image?: string;
  featured?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'residential-interior-design',
    number: '01',
    title: 'Residential Interior Design',
    category: 'Residential',
    description:
      'Complete spatial storytelling for private residences, apartments, and villas—balancing personal comfort with timeless architectural warmth.',
    highlights: ['End-to-end spatial layout', 'Custom millwork detailing', 'Cohesive room flow'],
    image: STUDIO_IMAGES.livingAfter,
    featured: true,
  },
  {
    id: 'commercial-interior-design',
    number: '02',
    title: 'Commercial Interior Design',
    category: 'Commercial',
    description:
      'Purpose-driven commercial environments crafted to elevate brand identity, guest hospitality, and everyday operational clarity.',
    highlights: ['Brand-aligned atmosphere', 'Acoustic & lighting planning', 'Durable luxury finishes'],
    image: STUDIO_IMAGES.office,
    featured: true,
  },
  {
    id: 'luxury-home-interiors',
    number: '03',
    title: 'Luxury Home Interiors',
    category: 'Residential',
    description:
      'Bespoke multi-room residential concepts featuring natural stone, warm veneers, layered illumination, and curated material restraint.',
    highlights: ['Bespoke furniture curation', 'Architectural ceiling coves', 'Tailored upholstery'],
    image: STUDIO_IMAGES.bedroom,
    featured: true,
  },
  {
    id: 'salon-interiors',
    number: '04',
    title: 'Salon Interiors',
    category: 'Commercial',
    description:
      'Sculptural beauty and grooming sanctuaries engineered around flattering mirror lighting, serene circulation, and tactile stone stations.',
    highlights: ['Backlit mirror geometry', 'Ergonomic styling zones', 'Calm guest reception'],
    image: STUDIO_IMAGES.salon,
    featured: true,
  },
  {
    id: 'modular-kitchen-design',
    number: '05',
    title: 'Modular Kitchen Design',
    category: 'Residential',
    description:
      'Ergonomic culinary spaces uniting refined stone waterfall islands, fluted joinery, concealed storage, and enduring hardware.',
    highlights: ['Workflow zoning', 'Bookmatched stone islands', 'Integrated appliance bays'],
    image: STUDIO_IMAGES.kitchen,
    featured: true,
  },
  {
    id: 'living-room-design',
    number: '06',
    title: 'Living Room Design',
    category: 'Residential',
    description:
      'Inviting conversation lounges anchored by balanced natural daylight, sculptural seating, and understated wall compositions.',
    highlights: ['Feature wall paneling', 'Layered ambient lighting', 'Art & object placement'],
  },
  {
    id: 'bedroom-interiors',
    number: '07',
    title: 'Bedroom Interiors',
    category: 'Residential',
    description:
      'Restful private suites layered with soft textiles, integrated wardrobe elevations, and gentle indirect bedside illumination.',
    highlights: ['Custom headboard walls', 'Walk-in wardrobe planning', 'Soft acoustic palettes'],
  },
  {
    id: 'office-interiors',
    number: '08',
    title: 'Office Interiors',
    category: 'Commercial',
    description:
      'Executive suites and collaborative studios combining fluted glass partitions, clean desk ergonomics, and composed warmth.',
    highlights: ['Executive cabins', 'Conference room acoustics', 'Bespoke storage walls'],
  },
  {
    id: '3d-interior-visualization',
    number: '09',
    title: '3D Interior Visualization',
    category: 'Advisory & Craft',
    description:
      'Photorealistic spatial renders and lighting previews so clients can experience materiality, proportion, and mood before execution.',
    highlights: ['True-to-scale 3D views', 'Day & evening lighting tests', 'Finish comparisons'],
  },
  {
    id: 'space-planning',
    number: '10',
    title: 'Space Planning',
    category: 'Advisory & Craft',
    description:
      'Precision architectural floor plans maximizing circulation, natural light, storage efficiency, and functional clarity.',
    highlights: ['2D furniture layouts', 'Electrical & lighting plans', 'Sightline optimization'],
  },
  {
    id: 'furniture-material-selection',
    number: '11',
    title: 'Furniture & Material Selection',
    category: 'Advisory & Craft',
    description:
      'Curated sourcing of natural stones, veneers, fabrics, lighting fixtures, and bespoke furnishings tailored to your palette.',
    highlights: ['Material moodboards', 'Hardware & fixture curation', 'Soft furnishing styling'],
  },
];

export type PortfolioCategory =
  | 'All'
  | 'Featured Projects'
  | '3BHK'
  | 'Salon'
  | 'Office'
  | 'Photoshoots'
  | 'Site Diaries'
  | 'Client Love';

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Featured Projects',
  '3BHK',
  'Salon',
  'Office',
  'Photoshoots',
  'Site Diaries',
  'Client Love',
];

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  secondaryCategories?: Exclude<PortfolioCategory, 'All'>[];
  spaceType: string;
  locationScope: string;
  summary: string;
  materials: string[];
  image: string;
  aspect: 'tall' | 'wide' | 'square';
  isShellPreview?: boolean;
  demoLabel: string;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'ivory-pavilion-living',
    title: 'The Ivory & Walnut Residence Lounge',
    category: 'Featured Projects',
    secondaryCategories: ['3BHK', 'Photoshoots'],
    spaceType: '3BHK Living Pavilion',
    locationScope: 'Illustrative Concept · Gujarat Residential Aesthetic',
    summary:
      'A serene living room concept pairing curved bouclé seating and honed travertine with warm walnut fluting and filtered daylight.',
    materials: ['Honed Travertine', 'Fluted Walnut', 'Champagne Brass', 'Sheer Linen'],
    image: STUDIO_IMAGES.livingAfter,
    aspect: 'wide',
    demoLabel: 'Concept Demo Example',
  },
  {
    id: 'atelier-botanica-salon',
    title: 'Atelier Sanctuary Salon Suite',
    category: 'Salon',
    secondaryCategories: ['Featured Projects', 'Photoshoots'],
    spaceType: 'Boutique Hair & Beauty Studio',
    locationScope: 'Illustrative Concept · Commercial Hospitality',
    summary:
      'Arched backlit mirrors and monolithic stone counters create a tranquil, editorial beauty experience with warm indirect glow.',
    materials: ['Limewash Plaster', 'Cream Travertine', 'Brushed Brass', 'Textured Bouclé'],
    image: STUDIO_IMAGES.salon,
    aspect: 'tall',
    demoLabel: 'Concept Demo Example',
  },
  {
    id: 'serene-oak-suite',
    title: 'Warm Cove Master Suite',
    category: '3BHK',
    secondaryCategories: ['Client Love', 'Featured Projects'],
    spaceType: 'Primary Residence Bedroom',
    locationScope: 'Illustrative Concept · Quiet Luxury Suite',
    summary:
      'Designed around tactile calm: upholstered champagne paneling, concealed perimeter cove light, and organic linen layering.',
    materials: ['Smoked White Oak', 'Suede Upholstery', 'Travertine Plinths', 'Antique Brass'],
    image: STUDIO_IMAGES.bedroom,
    aspect: 'square',
    demoLabel: 'Concept Demo Example',
  },
  {
    id: 'atrium-executive-studio',
    title: 'Fluted Glass Executive Studio',
    category: 'Office',
    secondaryCategories: ['Featured Projects'],
    spaceType: 'Architectural Workspace & Boardroom',
    locationScope: 'Illustrative Concept · Commercial Workplace',
    summary:
      'Refined executive space balancing acoustic privacy behind bronze-framed fluted glass with warm stone and saddle leather.',
    materials: ['Fluted Architectural Glass', 'Smoked Oak', 'Travertine Base', 'Cognac Leather'],
    image: STUDIO_IMAGES.office,
    aspect: 'wide',
    demoLabel: 'Concept Demo Example',
  },
  {
    id: 'sculpted-stone-kitchen',
    title: 'Vein-Cut Travertine Culinary Island',
    category: '3BHK',
    secondaryCategories: ['Photoshoots', 'Client Love'],
    spaceType: 'Modular Kitchen & Dining',
    locationScope: 'Illustrative Concept · Contemporary 3BHK',
    summary:
      'Bookmatched natural stone waterfall island anchored against matte taupe cabinetry and alabaster sculptural pendants.',
    materials: ['Vein-Cut Travertine', 'Matte Taupe Lacquer', 'Alabaster Stone', 'Walnut Fluting'],
    image: STUDIO_IMAGES.kitchen,
    aspect: 'square',
    demoLabel: 'Concept Demo Example',
  },
  {
    id: 'bare-shell-site-study',
    title: 'Structural Shell & Daylight Study',
    category: 'Site Diaries',
    spaceType: 'Pre-Design Site Assessment',
    locationScope: 'Illustrative Site Stage · Spatial Planning',
    summary:
      'Documenting raw concrete spans, window orientation, and column geometry before sculpting custom ceiling coves and millwork.',
    materials: ['Raw Concrete Shell', 'Structural Grid', 'Daylight Mapping', 'MEP Alignment'],
    image: STUDIO_IMAGES.livingBeforeShell,
    aspect: 'wide',
    isShellPreview: true,
    demoLabel: 'Site Stage Demo Example',
  },
  {
    id: 'golden-hour-styling',
    title: 'Material Palette & Styling Session',
    category: 'Photoshoots',
    secondaryCategories: ['Client Love'],
    spaceType: 'Editorial Styling & Finish Review',
    locationScope: 'Illustrative Concept · Curated Finishes',
    summary:
      'Every surface—from brushed bronze floor lamps to woven wool rugs—is curated for tonal harmony across morning and evening light.',
    materials: ['Woven Wool Rug', 'Brushed Bronze', 'Plaster Art', 'Ceramic Vessels'],
    image: STUDIO_IMAGES.livingAfter,
    aspect: 'square',
    demoLabel: 'Concept Demo Example',
  },
  {
    id: 'client-experience-sanctuary',
    title: 'Tailored Comfort & Everyday Clarity',
    category: 'Client Love',
    spaceType: 'Client Experience Showcase',
    locationScope: 'Illustrative Concept · Personalized Living',
    summary:
      'Highlighting how thoughtful space planning turns daily routines—cooking, resting, and hosting—into effortless rituals.',
    materials: ['Ergonomic Proportions', 'Warm 2700K Lighting', 'Low-Maintenance Surfaces'],
    image: STUDIO_IMAGES.bedroom,
    aspect: 'tall',
    demoLabel: 'Illustrative Showcase',
  },
];

export interface TransformationItem {
  id: string;
  category: 'Living Room' | 'Bedroom' | 'Kitchen' | 'Salon' | 'Office' | 'Complete 3BHK Home';
  title: string;
  subtitle: string;
  beforeLabel: string;
  afterLabel: string;
  beforeNote: string;
  afterNote: string;
  beforeImage: string;
  afterImage: string;
  beforeMode: 'raw-photo' | 'architectural-shell';
  demoBadge: string;
}

export const TRANSFORMATIONS: TransformationItem[] = [
  {
    id: 'living-room',
    category: 'Living Room',
    title: 'Bare Concrete Shell to Ivory Lounge',
    subtitle: 'Architectural spatial transformation from raw structural slab to warm residential sanctuary.',
    beforeLabel: 'BEFORE · Raw Shell',
    afterLabel: 'AFTER · Finished Concept',
    beforeNote: 'Exposed concrete ceiling, raw screed floor, unframed structural columns.',
    afterNote: 'Fluted walnut millwork, recessed perimeter cove lighting, travertine & bouclé seating.',
    beforeImage: STUDIO_IMAGES.livingBeforeShell,
    afterImage: STUDIO_IMAGES.livingAfter,
    beforeMode: 'raw-photo',
    demoBadge: 'Illustrative Demo Example',
  },
  {
    id: 'complete-3bhk',
    category: 'Complete 3BHK Home',
    title: 'Unfinished Residence to Full 3BHK Concept',
    subtitle: 'Unified material flow across living, dining, kitchen, and private suites.',
    beforeLabel: 'BEFORE · Builder Bare Shell',
    afterLabel: 'AFTER · Curated 3BHK Living',
    beforeNote: 'Blank structural shell prior to partitioning, lighting, and surface finishes.',
    afterNote: 'Cohesive warm ivory plaster, wood paneling, sheer drapery, and layered ambient light.',
    beforeImage: STUDIO_IMAGES.livingBeforeShell,
    afterImage: STUDIO_IMAGES.livingAfter,
    beforeMode: 'raw-photo',
    demoBadge: 'Illustrative Demo Example',
  },
  {
    id: 'bedroom',
    category: 'Bedroom',
    title: 'Raw Suite Frame to Serene Master Bedroom',
    subtitle: 'Converting blank walls into fluted oak acoustics and soft upholstered warmth.',
    beforeLabel: 'BEFORE · Architectural Study',
    afterLabel: 'AFTER · Finished Suite',
    beforeNote: 'Monochrome shell layout with elevation & lighting grid alignment.',
    afterNote: 'Fluted oak wall, upholstered headboard, travertine nightstands, warm cove glow.',
    beforeImage: STUDIO_IMAGES.bedroom,
    afterImage: STUDIO_IMAGES.bedroom,
    beforeMode: 'architectural-shell',
    demoBadge: 'Illustrative Concept Demo',
  },
  {
    id: 'kitchen',
    category: 'Kitchen',
    title: 'Service Bay to Sculptural Modular Kitchen',
    subtitle: 'Integrating workflow ergonomics with bookmatched travertine and fluted joinery.',
    beforeLabel: 'BEFORE · Spatial Wireframe',
    afterLabel: 'AFTER · Bespoke Modular Kitchen',
    beforeNote: 'Pre-finish plumbing & cabinetry layout grid.',
    afterNote: 'Waterfall travertine island, matte taupe tall units, alabaster pendant illumination.',
    beforeImage: STUDIO_IMAGES.kitchen,
    afterImage: STUDIO_IMAGES.kitchen,
    beforeMode: 'architectural-shell',
    demoBadge: 'Illustrative Concept Demo',
  },
  {
    id: 'salon',
    category: 'Salon',
    title: 'Commercial Floorplate to Boutique Salon',
    subtitle: 'Sculpting arched mirror bays and travertine styling counters for luxury hospitality.',
    beforeLabel: 'BEFORE · Commercial Shell',
    afterLabel: 'AFTER · Boutique Salon',
    beforeNote: 'Unfinished commercial bay mapped for mirror rhythm and station spacing.',
    afterNote: 'Limewash arches, backlit brass mirrors, stone stations, curved bouclé chairs.',
    beforeImage: STUDIO_IMAGES.salon,
    afterImage: STUDIO_IMAGES.salon,
    beforeMode: 'architectural-shell',
    demoBadge: 'Illustrative Concept Demo',
  },
  {
    id: 'office',
    category: 'Office',
    title: 'Open Floorplate to Executive Studio',
    subtitle: 'Balancing acoustic privacy with daylight transparency through fluted glass.',
    beforeLabel: 'BEFORE · Partition Grid',
    afterLabel: 'AFTER · Executive Studio',
    beforeNote: 'Bare commercial floorplate mapped for acoustic zoning and desk alignment.',
    afterNote: 'Fluted glass partitions, smoked oak conference table, recessed lit display shelving.',
    beforeImage: STUDIO_IMAGES.office,
    afterImage: STUDIO_IMAGES.office,
    beforeMode: 'architectural-shell',
    demoBadge: 'Illustrative Concept Demo',
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const DESIGN_PROCESS: ProcessStep[] = [
  {
    step: '01',
    title: 'Initial Consultation',
    description:
      'An introductory conversation to understand your property, site timeline, scope, and aesthetic aspirations.',
  },
  {
    step: '02',
    title: 'Understanding Client Requirements',
    description:
      'Deep-dive into daily routines, functional priorities, storage needs, lifestyle habits, and commercial workflows.',
  },
  {
    step: '03',
    title: 'Concept & Space Planning',
    description:
      'Architectural zoning, circulation optimization, furniture layouts, and overall design direction tailored to your footprint.',
  },
  {
    step: '04',
    title: 'Material and Design Selection',
    description:
      'Curating natural stones, wood veneers, fabrics, hardware, wall finishes, and lighting fixtures into tactile palettes.',
  },
  {
    step: '05',
    title: 'Design Development & Visualization',
    description:
      'Detailed elevation drawings and 3D interior visualizations so every proportion and shadow can be reviewed clearly.',
  },
  {
    step: '06',
    title: 'Final Design Presentation',
    description:
      'Comprehensive walkthrough of finalized drawings, finishes, and execution-ready design documentation.',
  },
];

export interface StudioPillar {
  index: string;
  title: string;
  description: string;
}

export const WHY_JD_STUDIO: StudioPillar[] = [
  {
    index: '01',
    title: 'Women-Owned Design Studio',
    description:
      'Founded and led by Principal Designer Jinal Desai with thoughtful leadership, empathy, and creative precision.',
  },
  {
    index: '02',
    title: 'Personalized Design Approach',
    description:
      'Every space is shaped around how you genuinely live or work—never copied from one-size-fits-all templates.',
  },
  {
    index: '03',
    title: 'Residential & Commercial Design',
    description:
      'Versatile expertise spanning refined 3BHK residences, luxury homes, boutique salons, and executive offices.',
  },
  {
    index: '04',
    title: 'Thoughtful Space Planning',
    description:
      'Purposeful layouts that maximize daylight, natural movement, and clutter-free storage across every square foot.',
  },
  {
    index: '05',
    title: 'Attention to Detail',
    description:
      'From veneer grain alignment to indirect cove lighting and hardware finishes, subtle details define the experience.',
  },
  {
    index: '06',
    title: 'Aesthetic & Functional Balance',
    description:
      'Interiors crafted to look timeless in photography while remaining effortlessly comfortable and durable every day.',
  },
];

export const STUDIO_HOURS = [
  { day: 'Monday', hours: '11 AM – 7 PM', open: true },
  { day: 'Tuesday', hours: '11 AM – 7 PM', open: true },
  { day: 'Wednesday', hours: '11 AM – 7 PM', open: true },
  { day: 'Thursday', hours: '11 AM – 7 PM', open: true },
  { day: 'Friday', hours: '11 AM – 7 PM', open: true },
  { day: 'Saturday', hours: '11 AM – 7 PM', open: true },
  { day: 'Sunday', hours: 'CLOSED', open: false },
];

export const CONSULTATION_SLOTS = [
  '11 AM – 12 PM',
  '12 PM – 1 PM',
  '1 PM – 2 PM',
  '2 PM – 3 PM',
  '3 PM – 4 PM',
  '4 PM – 5 PM',
  '5 PM – 6 PM',
  '6 PM – 7 PM',
];

export const PROJECT_TYPES = [
  'Residential Interior Design',
  'Complete 3BHK Home',
  'Luxury Home Interiors',
  'Living Room & Bedroom',
  'Modular Kitchen Design',
  'Salon Interiors',
  'Office / Commercial Interiors',
  '3D Visualization & Space Planning',
];

export interface InstagramPreviewItem {
  id: string;
  caption: string;
  category: string;
  image: string;
}

export const INSTAGRAM_GALLERY: InstagramPreviewItem[] = [
  {
    id: 'ig-1',
    caption: 'Warm ivory plaster, fluted walnut, and morning sunlight.',
    category: 'Living Room Concept',
    image: STUDIO_IMAGES.livingAfter,
  },
  {
    id: 'ig-2',
    caption: 'Arched backlit mirrors and cream travertine stations.',
    category: 'Salon Highlight',
    image: STUDIO_IMAGES.salon,
  },
  {
    id: 'ig-3',
    caption: 'Quiet bedroom sanctuary layered in linen and warm oak.',
    category: 'Master Suite',
    image: STUDIO_IMAGES.bedroom,
  },
  {
    id: 'ig-4',
    caption: 'Vein-cut stone waterfall island and bespoke joinery.',
    category: 'Kitchen Detail',
    image: STUDIO_IMAGES.kitchen,
  },
  {
    id: 'ig-5',
    caption: 'Fluted glass partitions and smoked oak executive table.',
    category: 'Office Highlight',
    image: STUDIO_IMAGES.office,
  },
  {
    id: 'ig-6',
    caption: 'From raw concrete shell to curated architectural calm.',
    category: 'Site Diaries',
    image: STUDIO_IMAGES.livingBeforeShell,
  },
];
