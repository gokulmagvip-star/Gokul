export type CraftCategory = 'All' | 'Beaded Letter' | 'Stamped Metal' | 'Macramé Cord';

export type BraceletStyleId = 'beaded' | 'stamped' | 'macrame';

export interface CordPalette {
  id: string;
  label: string;
  hex: string;
  beadHex: string;
}

export interface CollectionPiece {
  id: string;
  styleId: BraceletStyleId;
  name: string;
  category: Exclude<CraftCategory, 'All'>;
  material: string;
  price: number;
  editionNote: string;
  dimensions: string;
  leadTime: string;
  image: string;
  alt: string;
  summary: string;
  craftDetails: string;
  careNote: string;
}

export interface GalleryWork {
  id: string;
  title: string;
  medium: string;
  year: string;
  caption: string;
  storyNote: string;
  image: string;
  alt: string;
  featured?: boolean;
  linkedProductId?: string;
}

export interface CraftChapter {
  number: string;
  title: string;
  subtitle: string;
  description: string;
}

export const BRAND_IMAGES = {
  heroStudio: '/src/assets/images/hero_bracelet_studio_1796749131309.jpg',
  makerHands: '/src/assets/images/about_bracelet_hands_1796749131830.jpg',
  beadedName: '/src/assets/images/bracelet_beaded_name_1796749132228.jpg',
  stampedBar: '/src/assets/images/bracelet_stamped_bar_1796749132581.jpg',
  macrameCord: '/src/assets/images/bracelet_macrame_cord_1796749132215.jpg',
} as const;

export const STUDIO_METRICS = [
  { value: '12 letters', label: 'Maximum custom name length per bracelet' },
  { value: '100%', label: 'Hand-braided, strung & stamped to order' },
  { value: '48 hrs', label: 'Bench turnaround for personalized pieces' },
  { value: '4 sizes', label: 'Tailored wrist fit plus adjustable clasp' },
];

export const ABOUT_PILLARS = [
  {
    index: '01.',
    title: 'Your Name, Hand-Strung or Stamped',
    body: 'Every bracelet begins with a name, date, or quiet word that matters to you—hand-punched into solid brass or threaded bead by bead onto natural cord.',
  },
  {
    index: '02.',
    title: 'Skin-Friendly Natural Materials',
    body: 'We work with waxed organic cotton, soft braided silk, stoneware seed beads, freshwater pearls, and solid brushed brass free from harsh plating.',
  },
  {
    index: '03.',
    title: 'Made for Everyday Wear & Gifting',
    body: 'Double-knotted ends and adjustable sliding macramé closures ensure each bracelet sits lightly on the wrist through daily life and arrives ready to gift.',
  },
];

export const COLLECTION_CATEGORIES: CraftCategory[] = [
  'All',
  'Beaded Letter',
  'Stamped Metal',
  'Macramé Cord',
];

export const CORD_PALETTES: CordPalette[] = [
  { id: 'sage', label: 'Sage Olive', hex: '#5D705C', beadHex: '#7A8C77' },
  { id: 'oatmeal', label: 'Oatmeal Linen', hex: '#C7BDA9', beadHex: '#D9D1C1' },
  { id: 'charcoal', label: 'Charcoal Slate', hex: '#383A3E', beadHex: '#4E5157' },
  { id: 'clay', label: 'Warm Clay', hex: '#A46A52', beadHex: '#B87E66' },
];

export const WRIST_SIZES = [
  'Small · 15 cm',
  'Medium · 17 cm',
  'Large · 19 cm',
  'Adjustable Slide',
];

export const COLLECTION_PIECES: CollectionPiece[] = [
  {
    id: 'meadow-beaded-name-bracelet',
    styleId: 'beaded',
    name: 'Meadow Stoneware & Pearl Name Bracelet',
    category: 'Beaded Letter',
    material: 'Matte ceramic beads & freshwater pearls',
    price: 38,
    editionNote: 'Up to 12 letters · Made to order',
    dimensions: 'Custom fit 15–19 cm · 4 mm beads',
    leadTime: 'Crafted & shipped in 2 business days',
    image: BRAND_IMAGES.beadedName,
    alt: 'Handmade custom name bracelets spelled Chloe, Olivia, and Maya with matte ivory letter beads, sage stoneware beads, and freshwater pearls on travertine',
    summary:
      'Matte ivory letter beads framed by muted sage stoneware seed beads, tiny freshwater pearls, and a hand-knotted adjustable closure.',
    craftDetails:
      'Strung on double-reinforced silk-nylon thread with solid brass crimp covers so the lettering sits centered and flat across the wrist.',
    careNote: 'Slide gently over wrist; remove before swimming to keep freshwater pearls lustrous.',
  },
  {
    id: 'alder-stamped-bar-bracelet',
    styleId: 'stamped',
    name: 'Alder Hand-Stamped Brass Bar Bracelet',
    category: 'Stamped Metal',
    material: 'Solid brushed brass & woven silk cord',
    price: 46,
    editionNote: 'Hand-punched · Lowercase or Caps',
    dimensions: '32 × 6 mm bar · Adjustable cord',
    leadTime: 'Crafted & shipped in 3 business days',
    image: BRAND_IMAGES.stampedBar,
    alt: 'Delicate hand-stamped brushed brass name bar bracelet reading emma on woven oatmeal silk cord beside steel letter punches',
    summary:
      'A slim solid brass nameplate individually hand-stamped with steel letter punches, darkened gently for crisp contrast, and knotted onto braided oatmeal silk.',
    craftDetails:
      'Because each letter is struck one at a time with a jeweler’s hammer, subtle variations in depth and alignment give every name bar its quiet signature.',
    careNote: 'Wipe lightly with a soft dry cloth; brass naturally deepens into a warm patina.',
  },
  {
    id: 'solstice-macrame-name-bracelet',
    styleId: 'macrame',
    name: 'Solstice Knotted Macramé Name Bracelet',
    category: 'Macramé Cord',
    material: 'Waxed cotton cord & engraved charm',
    price: 34,
    editionNote: 'Water-resistant cord · Engraved tag',
    dimensions: '6 mm flat braid · Sliding knot fit',
    leadTime: 'Crafted & shipped in 2 business days',
    image: BRAND_IMAGES.macrameCord,
    alt: 'Hand-knotted macrame name bracelets in sage-olive, warm sand, and charcoal cords with engraved walnut and brass name tags for Mia, Leo, Noah, Chloe, Jack, Sophie, Ruby, and Oliver',
    summary:
      'Tightly hand-knotted square-stitch macramé in waxed cotton cord, anchored by your choice of a warm walnut wood or brushed brass engraved name charm.',
    craftDetails:
      'Finished with a durable sliding macramé knot that adjusts effortlessly from child to adult wrist sizes without metal clasps.',
    careNote: 'Safe for everyday handwashing; pat dry if immersed in water.',
  },
];

export const STORY_CHAPTERS: CraftChapter[] = [
  {
    number: '01',
    title: 'Braiding & Preparing Natural Cords',
    subtitle: 'Strength before threading',
    description:
      'Every bracelet starts with cutting, waxing, and tensioning organic cotton or woven silk cord by hand so knots hold tightly and sit soft against the skin.',
  },
  {
    number: '02',
    title: 'Hand-Stamping & Letter Placement',
    subtitle: 'Each character set one by one',
    description:
      'Whether striking steel punches onto brushed brass or spacing ceramic letter beads between freshwater pearls, we align every name by eye on the bench.',
  },
  {
    number: '03',
    title: 'Sliding Knots & Gift Wrapping',
    subtitle: 'Ready to wear or give',
    description:
      'We finish each piece with tested sliding knots or solid brass clasps, inspect every edge, and tie it onto recycled linen cardstock stamped with our studio mark.',
  },
];

export const COLLECTOR_TESTIMONIAL = {
  quote:
    'I ordered four custom name bracelets—two stamped brass bars and two beaded sage bracelets—for my sisters and niece. Seeing their names stamped and strung with such neat knots made everyone tear up.',
  author: 'Hannah Morales',
  role: 'Gift Buyer & Repeat Patron · Tacoma, WA',
  context: 'Ordered 4 personalized name bracelets for a family gathering in 2026',
};

export const GALLERY_WORKS: GalleryWork[] = [
  {
    id: 'bench-custom-name-bracelets',
    title: 'Custom Name Orders on the Morning Bench',
    medium: 'Studio Archive · Braided Cord, Brass & Beads',
    year: '2026',
    caption: 'Personalized Isla, Oliver, Freya, and Mama bracelets laid out beside wooden bead trays and steel letter stamps.',
    storyNote:
      'Each morning begins with laying out the day’s custom names alongside cord spools and brass punches so every pairing of color and lettering is balanced before knotting.',
    image: BRAND_IMAGES.heroStudio,
    alt: 'Sunlit jewelry workbench with handmade Isla, Oliver, Freya, and Mama name bracelets, wooden bead tray, thread spools, and brass stamps',
    featured: true,
  },
  {
    id: 'threading-letter-beads',
    title: 'Threading Ceramic Letters by Hand',
    medium: 'Process Study · Braided Cotton & Spacers',
    year: '2026',
    caption: 'Aligning matte charcoal letter beads and brushed gold spacers onto twisted cord.',
    storyNote:
      'We test the spacing around each letter bead so rounded words sit gently over the curve of the wrist without pinching or gapping.',
    image: BRAND_IMAGES.makerHands,
    alt: 'Artisan hands threading matte letter beads and brushed gold spacers onto a braided charcoal cotton bracelet at a wooden workbench',
  },
  {
    id: 'stoneware-pearl-names',
    title: 'Chloe, Olivia & Maya · Sage Stoneware Study',
    medium: 'Beaded Letter · Stoneware & Freshwater Pearl',
    year: '2026',
    caption: 'Matte ivory alphabet beads paired with sage ceramic beads and tiny pearls.',
    storyNote:
      'Soft matte letter beads offer quiet contrast against sage stoneware and natural pearls—ideal for stacking multiple family names together.',
    image: BRAND_IMAGES.beadedName,
    alt: 'Three stacked custom name bracelets reading Chloe, Olivia, and Maya with sage stoneware beads and freshwater pearls on travertine',
    linkedProductId: 'meadow-beaded-name-bracelet',
  },
  {
    id: 'hand-stamped-emma-bar',
    title: 'Hand-Stamped Brass Name Bar',
    medium: 'Stamped Metal · Brushed Brass & Silk Cord',
    year: '2026',
    caption: 'Lowercase steel-punched lettering on brushed brass with oatmeal silk cord.',
    storyNote:
      'Individual steel stamps leave crisp, deep impressions inside solid brass that never fade or peel, finished on soft woven silk.',
    image: BRAND_IMAGES.stampedBar,
    alt: 'Hand-stamped brushed brass bar bracelet reading emma on oatmeal silk cord beside tiny jeweler hammer and letter punches',
    linkedProductId: 'alder-stamped-bar-bracelet',
  },
  {
    id: 'macrame-cord-editions',
    title: 'Knotted Macramé & Engraved Charms',
    medium: 'Macramé Cord · Walnut, Brass & Waxed Cotton',
    year: '2026',
    caption: 'Custom names engraved on round walnut, brass heart, and bar charms.',
    storyNote:
      'Customers can pair sage, sand, or charcoal macramé braids with circle, bar, or heart name tags tailored to any wrist size.',
    image: BRAND_IMAGES.macrameCord,
    alt: 'Row of eight knotted macrame bracelets in sage, sand, and charcoal cords with engraved wood and brass name charms',
    linkedProductId: 'solstice-macrame-name-bracelet',
  },
];

export const CONTACT_DETAILS = {
  email: 'hello@handmadewithlove.studio',
  phone: '+1 (503) 555-0194',
  address: '418 Alder Mill Lane, Portland, OR 97209',
  hours: 'Tuesday – Saturday, 10:00 AM – 6:00 PM',
  commissionsNote:
    'Matching family sets, bridal party name bracelets, and event orders ship within 4–7 business days.',
};
