export const STUDIO_IMAGES = {
  // Real JD Studio High-Resolution Project Photography
  creativeStudioWide: '/assets/aistudio/image_f1cadacf.png', // 1192x1020
  masterBedroomWarm: '/assets/aistudio/image_15f06900.png', // 1360x907
  modularKitchenSukoon: '/assets/aistudio/image_bbf7f41e.png', // 1360x892
  salonNailBar: '/assets/aistudio/image_ceec8424.png', // 1028x1020
  livingBlushWainscot: '/assets/aistudio/image_b460b638.png', // 680x1020
  officeWorkstation: '/assets/aistudio/image_e0b5bfcc.png', // 713x1020
  officeFrenchDoor: '/assets/aistudio/image_639178d1.png', // 724x1020
  youthBedroomGuitar: '/assets/aistudio/image_141c441f.png', // 765x1020
  teakMandirThreshold: '/assets/aistudio/image_22587428.png', // 680x1020

  // Real JD Studio Architectural Detail Vignettes (229px crisp detail tiles)
  salonMezzanine: '/assets/aistudio/image_d647bb2c.png', // 229x230
  salonStylingMirror: '/assets/aistudio/image_ae0af177.png', // 229x164
  sageBedroomSuite: '/assets/aistudio/image_22a0ec42.png', // 229x164
  cofferedLivingMirror: '/assets/aistudio/image_d64f1033.png', // 229x191
  drapedLivingArch: '/assets/aistudio/image_6eaf28b4.png', // 229x191
  pillarArtDetail: '/assets/aistudio/image_fb433915.png', // 229x164
  studioPlatformWide: '/assets/aistudio/image_cc099dc4.png', // 229x191
  timberDividerVista: '/assets/aistudio/image_0162cccc.png', // 229x383

  // Founder Portrait
  founderPortrait: '/assets/aistudio/image_4018063b.png', // 1080x1080

  // Illustrative Before-Transformation Shell Reference
  livingAfterDemo: '/src/assets/images/jd_hero_living_after_1796403511543.jpg',
  livingBeforeShell: '/src/assets/images/jd_living_before_shell_1796403511691.jpg',
} as const;

export const STUDIO_CONTACT = {
  businessName: 'JD Studio',
  founder: 'Jinal Desai',
  role: 'Founder & Principal Designer',
  phoneDisplay: '+91 89055 39431',
  phoneRaw: '+91 8905539431',
  phoneTel: 'tel:+918905539431',
  whatsappUrl: 'https://wa.me/918905539431',
  whatsappNumber: '918905539431',
  instagramUrl: 'https://www.instagram.com/_jd.studio__/',
  instagramHandle: '@_jd.studio__',
  personalInstagramUrl:
    'https://www.instagram.com/id_jinal_desai/?utm_source=ig_web_button_share_sheet',
  personalInstagramHandle: '@id_jinal_desai',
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
  aspectClass?: string;
  featured?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'residential-interior-design',
    number: '01',
    title: 'Residential Interior Design',
    category: 'Residential',
    description:
      'Complete spatial storytelling for private residences and 3BHK homes—balancing warmth, custom woodwork, and effortless daily comfort.',
    highlights: ['End-to-end spatial layout', 'Custom millwork detailing', 'Cohesive room flow'],
    image: STUDIO_IMAGES.masterBedroomWarm,
    aspectClass: 'aspect-[16/10] lg:aspect-[21/10]',
    featured: true,
  },
  {
    id: 'commercial-interior-design',
    number: '02',
    title: 'Commercial Interior Design',
    category: 'Commercial',
    description:
      'Signature workspaces and hospitality interiors crafted with sculptural geometry, acoustic glass partitions, and brand presence.',
    highlights: ['Brand-aligned atmosphere', 'Acoustic & lighting planning', 'Durable luxury finishes'],
    image: STUDIO_IMAGES.creativeStudioWide,
    aspectClass: 'aspect-[4/3.4]',
    featured: true,
  },
  {
    id: 'luxury-home-interiors',
    number: '03',
    title: 'Luxury Home Interiors',
    category: 'Residential',
    description:
      'Tailored living rooms and private suites layered with classic wall moldings, warm veneers, bespoke mandirs, and curated textures.',
    highlights: ['Bespoke furniture curation', 'Wall molding & coves', 'Tailored upholstery'],
    image: STUDIO_IMAGES.livingBlushWainscot,
    aspectClass: 'aspect-[4/4.2]',
    featured: true,
  },
  {
    id: 'salon-interiors',
    number: '04',
    title: 'Salon Interiors',
    category: 'Commercial',
    description:
      'Sculptural beauty and nail sanctuaries featuring arched backlit display niches, flattering lighting, and inviting hospitality seating.',
    highlights: ['Arched mirror & niche lighting', 'Ergonomic styling zones', 'Calm guest reception'],
    image: STUDIO_IMAGES.salonNailBar,
    aspectClass: 'aspect-[4/3.6]',
    featured: true,
  },
  {
    id: 'modular-kitchen-design',
    number: '05',
    title: 'Modular Kitchen Design',
    category: 'Residential',
    description:
      'Refined culinary spaces pairing fluted-glass upper cabinetry, textured tile backsplashes, and marble-top dining integration.',
    highlights: ['Workflow zoning', 'Fluted glass cabinetry', 'Integrated dining counters'],
    image: STUDIO_IMAGES.modularKitchenSukoon,
    aspectClass: 'aspect-[4/3]',
    featured: true,
  },
  {
    id: 'living-room-design',
    number: '06',
    title: 'Living Room Design',
    category: 'Residential',
    description:
      'Inviting conversation lounges anchored by balanced natural daylight, coffered ceilings, sculptural seating, and warm drapery.',
    highlights: ['Wainscoting & arch panels', 'Layered ambient lighting', 'Art & object placement'],
  },
  {
    id: 'bedroom-interiors',
    number: '07',
    title: 'Bedroom Interiors',
    category: 'Residential',
    description:
      'Restful private and youth suites layered with fluted acoustic paneling, window bay seating, and integrated wardrobes.',
    highlights: ['Fluted headboard walls', 'Window seating storage', 'Soft pastel & wood palettes'],
  },
  {
    id: 'office-interiors',
    number: '08',
    title: 'Office Interiors',
    category: 'Commercial',
    description:
      'Executive cabins, collaborative workstations, and curved reception desks uniting frosted partitions with warm tactile surfaces.',
    highlights: ['Executive cabins', 'Fluted glass partitions', 'Collaborative studio desks'],
  },
  {
    id: '3d-interior-visualization',
    number: '09',
    title: '3D Interior Visualization',
    category: 'Advisory & Craft',
    description:
      'Photorealistic spatial previews and lighting studies so clients can experience materiality, proportion, and mood before execution.',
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
  creditLine: string;
  summary: string;
  materials: string[];
  image: string;
  aspect: 'tall' | 'wide' | 'square';
  isCompactVignette?: boolean;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'creative-studio-lounge',
    title: 'Sculpted Studio Lounge & Beaded Screen',
    category: 'Office',
    secondaryCategories: ['Featured Projects', 'Photoshoots'],
    spaceType: 'Commercial Creative Studio',
    creditLine: 'JD Studio · Archicapture',
    summary:
      'A raised timber platform anchors curved terracotta sofas beneath a rounded ceiling soffit, framed by bespoke wooden bead screens and peach arched shelving.',
    materials: ['Raised Timber Platform', 'Curved Bouclé Seating', 'Wooden Bead Screen', 'Peach Plaster Arch'],
    image: STUDIO_IMAGES.creativeStudioWide,
    aspect: 'wide',
  },
  {
    id: 'sb-salon-nail-bar',
    title: 'SB By Jahanvi Joshi — Arched Nail Bar',
    category: 'Salon',
    secondaryCategories: ['Featured Projects', 'Client Love'],
    spaceType: 'Boutique Nail & Beauty Studio',
    creditLine: 'JD Studio · Commercial Hospitality',
    summary:
      'Twin illuminated plaster arches frame glass display tiers above a sculptural manicure counter, balanced by blush seating and a suspended halo fixture.',
    materials: ['Illuminated Arched Niches', 'Blush Upholstery', 'Brushed Gold Halo Light', 'Matte Ivory Counter'],
    image: STUDIO_IMAGES.salonNailBar,
    aspect: 'tall',
  },
  {
    id: 'warm-oak-master-suite',
    title: 'Fluted Oak & Terracotta Master Suite',
    category: '3BHK',
    secondaryCategories: ['Featured Projects', 'Photoshoots'],
    spaceType: '3BHK Primary Bedroom',
    creditLine: 'JD Studio · Studio 16mm',
    summary:
      'Warm vertical oak fluting, floor-to-ceiling wardrobes with sculptural black pulls, and an integrated window-bay bench create an inviting residential retreat.',
    materials: ['Fluted Oak Paneling', 'Two-Tone Wardrobe', 'Window Storage Bench', 'Upholstered Headboard'],
    image: STUDIO_IMAGES.masterBedroomWarm,
    aspect: 'wide',
  },
  {
    id: 'blush-wainscot-living',
    title: 'Molded Wainscoting & Blush Living Lounge',
    category: '3BHK',
    secondaryCategories: ['Photoshoots', 'Client Love'],
    spaceType: '3BHK Living Room',
    creditLine: 'JD Studio · Studio 16mm',
    summary:
      'Soft two-tone ivory and ochre wall moldings frame channel-tufted rose seating, paired with marble-and-brass nesting tables and curved ceiling coves.',
    materials: ['Two-Tone Wall Molding', 'Channel-Tufted Sofa', 'Marble & Brass Tables', 'Curved Cove Ceiling'],
    image: STUDIO_IMAGES.livingBlushWainscot,
    aspect: 'tall',
  },
  {
    id: 'sukoon-modular-kitchen',
    title: 'Sukoon Monochrome & Cream Kitchen',
    category: '3BHK',
    secondaryCategories: ['Featured Projects'],
    spaceType: 'Modular Kitchen & Dining',
    creditLine: 'JD Studio · Residential Craft',
    summary:
      'Classic cream shaker-and-fluted-glass cabinetry contrasts against a dark stacked ceramic backsplash and integrated marble dining nook.',
    materials: ['Fluted Glass Cabinets', 'Black Ceramic Backsplash', 'Quartz Countertop', 'Marble Dining Table'],
    image: STUDIO_IMAGES.modularKitchenSukoon,
    aspect: 'wide',
  },
  {
    id: 'collaborative-office-cabin',
    title: 'Collaborative Workspace & Fluted Glass Cabin',
    category: 'Office',
    secondaryCategories: ['Featured Projects', 'Site Diaries'],
    spaceType: 'Commercial Office Interior',
    creditLine: 'JD Studio · Archicapture',
    summary:
      'A fluted curved reception counter welcomes guests alongside linear wood-and-steel workstations and a curved acoustic glass executive enclosure.',
    materials: ['Curved Glass Partition', 'Fluted Reception Desk', 'Linear Oak Workstations', 'Planter Spine'],
    image: STUDIO_IMAGES.officeWorkstation,
    aspect: 'tall',
  },
  {
    id: 'scalloped-niche-french-doors',
    title: 'Scalloped Millwork & Blue French Partition',
    category: 'Office',
    secondaryCategories: ['Photoshoots'],
    spaceType: 'Executive Suite Threshold',
    creditLine: 'JD Studio · Archicapture',
    summary:
      'Playful scalloped wood joinery frames the threshold into a serene consultation lounge and slate-blue framed frosted glass executive cabin.',
    materials: ['Scalloped Timber Joinery', 'Frosted Glass Doors', 'Sculptural Desk', 'Neutral Bouclé Lounge'],
    image: STUDIO_IMAGES.officeFrenchDoor,
    aspect: 'tall',
  },
  {
    id: 'teak-mandir-corridor',
    title: 'Teak Slatted Mandir & Passage Threshold',
    category: '3BHK',
    secondaryCategories: ['Featured Projects', 'Client Love'],
    spaceType: 'Bespoke Home Temple & Foyer',
    creditLine: 'JD Studio · Archicapture',
    summary:
      'Warm vertical teak slats, concealed drawer storage, brass temple bells, and a tucked-in curved bench elevate the spiritual heart of the home.',
    materials: ['Teak Wood Louvers', 'Matte Ivory Shutters', 'Brass Temple Bells', 'Curved Storage Stool'],
    image: STUDIO_IMAGES.teakMandirThreshold,
    aspect: 'tall',
  },
  {
    id: 'fluted-pastel-youth-suite',
    title: 'Fluted Pastel Bedroom & Window Nook',
    category: '3BHK',
    secondaryCategories: ['Client Love'],
    spaceType: '3BHK Secondary Suite',
    creditLine: 'JD Studio · Residential Suite',
    summary:
      'Custom caramel-ribbed headboards wrap seamlessly from bed to sunlit window daybed, framed by fluted pastel paneling and recessed display cubbies.',
    materials: ['Ribbed Upholstered Bench', 'Pastel Fluted Wall', 'Integrated Book Cubbies', 'Tailored Roman Drapery'],
    image: STUDIO_IMAGES.youthBedroomGuitar,
    aspect: 'tall',
  },
];

export interface DetailVignetteItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  spaceNote: string;
  image: string;
}

export const DETAIL_VIGNETTES: DetailVignetteItem[] = [
  {
    id: 'vignette-salon-mezzanine',
    title: 'SB By Jahanvi Joshi · Mezzanine Salon',
    category: 'Salon',
    spaceNote: 'Double-height navy & ivory salon with mezzanine lounge and arched display.',
    image: STUDIO_IMAGES.salonMezzanine,
  },
  {
    id: 'vignette-salon-mirrors',
    title: 'Arched Mirror Styling Bay',
    category: 'Salon',
    spaceNote: 'Warm wall sconces flanking arched styling mirrors and blush salon chairs.',
    image: STUDIO_IMAGES.salonStylingMirror,
  },
  {
    id: 'vignette-sage-suite',
    title: 'Sage Fluted Wardrobe & Emerald Bed',
    category: '3BHK',
    spaceNote: 'Mint-sage paneling paired with floor-to-ceiling wardrobe storage and emerald headboard.',
    image: STUDIO_IMAGES.sageBedroomSuite,
  },
  {
    id: 'vignette-coffered-living',
    title: 'Coffered Ceiling & Arched Grid Mirror',
    category: 'Featured Projects',
    spaceNote: 'Geometric coffered ceiling over a neutral taupe lounge with arched mirror depth.',
    image: STUDIO_IMAGES.cofferedLivingMirror,
  },
  {
    id: 'vignette-draped-lounge',
    title: 'Walnut Pelmet & Recessed Arch Lounge',
    category: 'Client Love',
    spaceNote: 'Full-height pleated drapery with warm timber pelmet and recessed wall niche.',
    image: STUDIO_IMAGES.drapedLivingArch,
  },
  {
    id: 'vignette-pillar-art',
    title: 'Sculptural Pillar & Beaded Screen',
    category: 'Site Diaries',
    spaceNote: 'Structural column transformed into a vertical sculpture feature inside the studio.',
    image: STUDIO_IMAGES.pillarArtDetail,
  },
  {
    id: 'vignette-studio-platform',
    title: 'Raised Timber Platform Studio View',
    category: 'Office',
    spaceNote: 'Seamless flow between studio consultation lounge and framed gallery wall.',
    image: STUDIO_IMAGES.studioPlatformWide,
  },
  {
    id: 'vignette-timber-divider',
    title: 'Timber Display Divider & Living Vista',
    category: 'Photoshoots',
    spaceNote: 'Warm oak foyer partition framing pastel velvet seating and brass lighting.',
    image: STUDIO_IMAGES.timberDividerVista,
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
    title: 'Bare Concrete Shell to Curated Lounge',
    subtitle: 'Illustrative architectural transformation from raw structural slab to warm residential living.',
    beforeLabel: 'BEFORE · Raw Shell (Illustrative)',
    afterLabel: 'AFTER · Curated Concept',
    beforeNote: 'Exposed concrete ceiling, raw screed floor, unframed structural columns.',
    afterNote: 'Fluted walnut millwork, recessed perimeter cove lighting, travertine & bouclé seating.',
    beforeImage: STUDIO_IMAGES.livingBeforeShell,
    afterImage: STUDIO_IMAGES.livingAfterDemo,
    beforeMode: 'raw-photo',
    demoBadge: 'Illustrative Shell Comparison',
  },
  {
    id: 'bedroom',
    category: 'Bedroom',
    title: 'Structural Grid to Fluted Oak Master Suite',
    subtitle: 'Converting blank bedroom walls into bespoke oak paneling, wardrobes, and window seating.',
    beforeLabel: 'BEFORE · Architectural Study',
    afterLabel: 'AFTER · JD Studio Suite',
    beforeNote: 'Pre-finish wall elevation and wardrobe lighting grid alignment.',
    afterNote: 'Fluted oak accent wall, integrated window bench, and tailored warm lighting.',
    beforeImage: STUDIO_IMAGES.masterBedroomWarm,
    afterImage: STUDIO_IMAGES.masterBedroomWarm,
    beforeMode: 'architectural-shell',
    demoBadge: 'JD Studio Project · Shell Study',
  },
  {
    id: 'kitchen',
    category: 'Kitchen',
    title: 'Service Bay to Sukoon Modular Kitchen',
    subtitle: 'Integrating workflow ergonomics with fluted glass cabinetry and stacked ceramic tile.',
    beforeLabel: 'BEFORE · Spatial Wireframe',
    afterLabel: 'AFTER · JD Studio Kitchen',
    beforeNote: 'Pre-finish plumbing, electrical & modular cabinetry elevation grid.',
    afterNote: 'Cream shaker units, fluted glass shutters, monochrome backsplash, and dining integration.',
    beforeImage: STUDIO_IMAGES.modularKitchenSukoon,
    afterImage: STUDIO_IMAGES.modularKitchenSukoon,
    beforeMode: 'architectural-shell',
    demoBadge: 'JD Studio Project · Shell Study',
  },
  {
    id: 'salon',
    category: 'Salon',
    title: 'Commercial Floorplate to SB Boutique Salon',
    subtitle: 'Sculpting arched backlit display niches and refined hospitality counters.',
    beforeLabel: 'BEFORE · Commercial Shell',
    afterLabel: 'AFTER · SB By Jahanvi Joshi',
    beforeNote: 'Unfinished commercial bay mapped for arched niche rhythm and counter ergonomics.',
    afterNote: 'Backlit arched nail displays, blush upholstery, and suspended gold halo illumination.',
    beforeImage: STUDIO_IMAGES.salonNailBar,
    afterImage: STUDIO_IMAGES.salonNailBar,
    beforeMode: 'architectural-shell',
    demoBadge: 'JD Studio Project · Shell Study',
  },
  {
    id: 'office',
    category: 'Office',
    title: 'Open Floorplate to Sculpted Studio Lounge',
    subtitle: 'Elevating commercial conversation zones with raised timber decking and acoustic dividers.',
    beforeLabel: 'BEFORE · Floorplate Grid',
    afterLabel: 'AFTER · JD Studio Office',
    beforeNote: 'Bare commercial slab mapped for raised platform zoning and ceiling coves.',
    afterNote: 'Raised wood deck, curved terracotta sofas, wooden bead screen, and peach arch shelving.',
    beforeImage: STUDIO_IMAGES.creativeStudioWide,
    afterImage: STUDIO_IMAGES.creativeStudioWide,
    beforeMode: 'architectural-shell',
    demoBadge: 'JD Studio Project · Shell Study',
  },
  {
    id: 'complete-3bhk',
    category: 'Complete 3BHK Home',
    title: 'Unfinished Residence to Full 3BHK Sanctuary',
    subtitle: 'Unified material flow across living, dining, kitchen, mandir, and private suites.',
    beforeLabel: 'BEFORE · Builder Bare Shell (Illustrative)',
    afterLabel: 'AFTER · Curated 3BHK Living',
    beforeNote: 'Blank structural shell prior to partitioning, lighting, and surface finishes.',
    afterNote: 'Cohesive warm ivory plaster, wood paneling, sheer drapery, and layered ambient light.',
    beforeImage: STUDIO_IMAGES.livingBeforeShell,
    afterImage: STUDIO_IMAGES.livingAfterDemo,
    beforeMode: 'raw-photo',
    demoBadge: 'Illustrative Shell Comparison',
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
    caption: 'SB By Jahanvi Joshi — Double-height salon & mezzanine lounge.',
    category: 'Salon Highlight',
    image: STUDIO_IMAGES.salonMezzanine,
  },
  {
    id: 'ig-2',
    caption: 'Two-tone wall moldings paired with blush fluted seating.',
    category: '3BHK Living',
    image: STUDIO_IMAGES.livingBlushWainscot,
  },
  {
    id: 'ig-3',
    caption: 'Backlit arched displays and calm neutral manicure counters.',
    category: 'SB Nail Bar',
    image: STUDIO_IMAGES.salonNailBar,
  },
  {
    id: 'ig-4',
    caption: 'Sukoon kitchen with fluted glass cabinets and monochrome tile.',
    category: 'Kitchen Craft',
    image: STUDIO_IMAGES.modularKitchenSukoon,
  },
  {
    id: 'ig-5',
    caption: 'Teak slatted mandir partition with brass bells and matte shutters.',
    category: 'Custom Joinery',
    image: STUDIO_IMAGES.teakMandirThreshold,
  },
  {
    id: 'ig-6',
    caption: 'Fluted glass cabins and curved terracotta studio seating.',
    category: 'Office Highlight',
    image: STUDIO_IMAGES.officeWorkstation,
  },
];

export interface FaqItem {
  id: string;
  number: string;
  question: string;
  answer: string;
  highlights?: string[];
}

export const STUDIO_FAQS: FaqItem[] = [
  {
    id: 'faq-founder-studio',
    number: '01',
    question: 'Who leads JD Studio and what defines your design approach?',
    answer:
      'JD Studio is a women-owned interior design studio founded and led by Principal Designer Jinal Desai. Every residential and commercial project receives direct creative stewardship—balancing warm materiality, personalized spatial storytelling, natural light, and practical everyday functionality.',
    highlights: ['Women-Owned Design Studio', 'Led by Jinal Desai', 'Tailored Residential & Commercial Interiors'],
  },
  {
    id: 'faq-services-scope',
    number: '02',
    question: 'Which residential and commercial interior services do you offer?',
    answer:
      'JD Studio offers complete interior architecture and styling across 3BHK homes, living rooms, master and secondary bedrooms, modular kitchens, bespoke home mandirs, boutique salons, creative studios, and executive offices—alongside dedicated 3D Interior Visualization, Space Planning, and Furniture & Material Selection.',
    highlights: ['3BHK & Luxury Homes', 'Salons & Executive Offices', '3D Visualization & Space Planning'],
  },
  {
    id: 'faq-service-locations',
    number: '03',
    question: 'Where does JD Studio provide interior design services?',
    answer:
      'JD Studio primarily serves clients across Ahmedabad, Rajkot, and throughout Gujarat for residential and commercial interior commissions.',
    highlights: ['Ahmedabad', 'Rajkot', 'Across Gujarat'],
  },
  {
    id: 'faq-design-process',
    number: '04',
    question: 'How does the JD Studio design journey work from start to finish?',
    answer:
      'Our process follows six structured milestones: Initial Consultation, Understanding Client Requirements, Concept & Space Planning, Material and Design Selection, Design Development & 3D Visualization, and Final Design Presentation with finalized drawings and surface direction.',
    highlights: ['6 Structured Milestones', 'Tactile Material Boards', 'Photorealistic 3D Previews'],
  },
  {
    id: 'faq-working-hours',
    number: '05',
    question: 'What are JD Studio’s consultation hours and working days?',
    answer:
      'JD Studio is open Monday through Saturday from 11 AM to 7 PM, offering 1-hour consultation windows. The studio is closed on Sundays, and consultation requests remain subject to confirmation by JD Studio.',
    highlights: ['Monday – Saturday: 11 AM – 7 PM', 'Sunday: Closed', '1-Hour Consultation Slots'],
  },
  {
    id: 'faq-book-consultation',
    number: '06',
    question: 'How can I book a consultation or connect directly with JD Studio?',
    answer:
      'You can submit a consultation request directly through the Appointment section on this website (which opens a pre-filled WhatsApp message), call or WhatsApp +91 89055 39431, or reach out via Studio Instagram (@_jd.studio__) or Founder Jinal Desai’s Instagram (@id_jinal_desai).',
    highlights: ['Call / WhatsApp: +91 89055 39431', 'Studio: @_jd.studio__', 'Founder: @id_jinal_desai'],
  },
];

