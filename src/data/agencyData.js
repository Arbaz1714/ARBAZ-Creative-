/**
 * AVERY DEVIS AGENCY — EDITABLE SITE DATA
 * ------------------------------------------------------------------
 * Keep all text, links, Instagram pages, media paths, and contact info
 * centralized here so updates stay simple.
 *
 * ZERO fabricated achievements, clients, statistics, or portraits.
 */

export const AGENCY = {
  name: 'AVERY DEVIS AGENCY',
  shortName: 'AVERY DEVIS',
  logoPath: 'images/avery-devis-logo.jpg',
  headline: 'WE CONNECT BRANDS WITH THE RIGHT AUDIENCE.',
  supportingLine: 'Influencer Marketing | Creator Network | Digital Campaigns',
  year: '2026',
  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'Network', href: '#network' },
    { label: 'Services', href: '#services' },
    { label: 'Our Work', href: '#work' },
  ],
};

/**
 * OFFICIAL AGENCY BUSINESS CONTACT (strictly separate from personal contact)
 */
export const AGENCY_CONTACT = {
  email: 'averydevisagency@gmail.com',
  emailHref: 'mailto:averydevisagency@gmail.com',
  instagramHandle: '@avery_devis_agency',
  instagramUrl:
    'https://www.instagram.com/avery_devis_agency?fqnt=MXlwMnJrMGJ0MDll',
  whatsappNumbers: [
    {
      label: 'Primary Business WhatsApp',
      shortLabel: 'Primary',
      display: '+91 9076847391',
      phoneHref: 'tel:+919076847391',
      whatsappHref: 'https://wa.me/919076847391',
    },
    {
      label: 'Secondary Business WhatsApp',
      shortLabel: 'Secondary',
      display: '+91 7979941775',
      phoneHref: 'tel:+917979941775',
      whatsappHref: 'https://wa.me/917979941775',
    },
  ],
  phoneDisplay: '+91 9076847391',
  phoneHref: 'tel:+919076847391',
  whatsappHref: 'https://wa.me/919076847391',
};

/**
 * SINGLE PERSONAL PROFILE — CREATIVE LEAD
 * Personal contact stays strictly inside the About / Creative Lead section.
 */
export const CREATIVE_LEAD = {
  label: 'ABOUT / CREATIVE LEAD',
  name: 'Arbaz Rollbaz',
  roleLine: 'Social Media | AI Creative Production | Creative Direction',
  portraitPath: 'images/arbaz-rolbaz.jpg',
  summary:
    'Leading social media strategy, AI creative production, and creative direction for Avery Devis Agency.',
  personalContact: {
    email: 'arbazrollbazz@gmail.com',
    emailHref: 'mailto:arbazrollbazz@gmail.com',
    phoneDisplay: '+91 7979941775',
    phoneHref: 'tel:+917979941775',
    instagramHandle: '@arbaz_rollbazz',
    instagramUrl: 'https://www.instagram.com/arbaz_rollbazz/',
  },
};

const createPlaceholderPages = (code, count = 3) =>
  Array.from({ length: count }, (_, idx) => ({
    id: `${code}-${idx + 1}`,
    handle: `@replace_${code}_${idx + 1}`,
    name: `Featured Page Slot ${idx + 1}`,
    instagramUrl: 'https://www.instagram.com/', // Replace with verified profile URL
    followers: 'Editable',
    isPlaceholder: true,
  }));

export const NETWORK_CATEGORIES = [
  {
    id: 'pc-pages',
    title: 'PC Pages',
    count: 200,
    featuredPages: createPlaceholderPages('pc', 3),
  },
  {
    id: 'normal-edit-pages',
    title: 'Normal Edit Pages',
    count: 150,
    featuredPages: createPlaceholderPages('edit', 3),
  },
  {
    id: 'meme-pages',
    title: 'Meme Pages',
    count: 60,
    featuredPages: createPlaceholderPages('meme', 3),
  },
  {
    id: 'movies-pages',
    title: 'Movies Pages',
    count: 100,
    featuredPages: createPlaceholderPages('movies', 3),
  },
  {
    id: 'sports-nano-influencers',
    title: 'Sports Nano Influencers',
    count: 50,
    featuredPages: createPlaceholderPages('sportsnano', 3),
  },
  {
    id: 'sports-edit-pages',
    title: 'Sports Edit Pages',
    count: 100,
    featuredPages: createPlaceholderPages('sportsedit', 3),
  },
  {
    id: 'sports-influencers',
    title: 'Sports Influencers',
    count: 50,
    featuredPages: createPlaceholderPages('sportsinf', 3),
  },
  {
    id: 'song-promotion',
    title: 'Song Promotion',
    count: 100,
    featuredPages: createPlaceholderPages('song', 3),
  },
  {
    id: 'movie-review-reality-show',
    title: 'Movie Review & Reality Show',
    count: 50,
    featuredPages: createPlaceholderPages('review', 3),
  },
  {
    id: 'marathi-pages',
    title: 'Marathi Pages',
    count: 50,
    featuredPages: createPlaceholderPages('marathi', 3),
  },
  {
    id: 'political-pages',
    title: 'Political Pages',
    count: 100,
    featuredPages: createPlaceholderPages('political', 3),
  },
];

export const TOTAL_NETWORK_PAGES = NETWORK_CATEGORIES.reduce(
  (sum, item) => sum + item.count,
  0
);

export const SERVICES = [
  {
    number: '01',
    title: 'Influencer Marketing',
    description:
      'Connecting brands with relevant creators and nano influencers for authentic campaign reach.',
  },
  {
    number: '02',
    title: 'PR Campaigns',
    description:
      'Coordinated visibility pushes across entertainment, meme, regional, and commentary pages.',
  },
  {
    number: '03',
    title: 'Brand Promotions',
    description:
      'Structured promotions executed across our categorized Instagram page network.',
  },
  {
    number: '04',
    title: 'AI Creative Production',
    description:
      'Clean AI-powered campaign visuals, video concepts, and creative direction for modern brands.',
  },
];

/**
 * OUR WORK — Add real campaign images/videos to /public/work and link them here.
 */
export const WORK_ITEMS = [
  {
    id: 'work-01',
    title: 'Campaign Slot 01',
    category: 'Brand Promotion',
    type: 'image', // 'image' | 'video'
    mediaUrl: null,
  },
  {
    id: 'work-02',
    title: 'Campaign Slot 02',
    category: 'AI Creative Production',
    type: 'video',
    mediaUrl: null,
  },
  {
    id: 'work-03',
    title: 'Campaign Slot 03',
    category: 'Influencer Campaign',
    type: 'image',
    mediaUrl: null,
  },
  {
    id: 'work-04',
    title: 'Campaign Slot 04',
    category: 'Song Promotion',
    type: 'video',
    mediaUrl: null,
  },
];
