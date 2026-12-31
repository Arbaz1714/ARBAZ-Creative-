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
 * EDITOR'S SPOTLIGHT — 3-VIDEO CINEMATIC SHOWCASE
 * Exact uploaded videos in upload order (01 through 03).
 */
export const EDITOR_SPOTLIGHT_VIDEOS = [
  {
    id: 'edit-01',
    number: '01',
    title: 'Scout — Season Edit',
    subtitle: 'After Effects · Motion Graphics & Transitions',
    videoPath: 'videos/editor-spotlight/edit-01.mp4',
  },
  {
    id: 'edit-02',
    number: '02',
    title: 'The Society — Rock Kacchi Edit',
    subtitle: 'PC Editing · Kinetic Typography & VFX',
    videoPath: 'videos/editor-spotlight/edit-02.mp4',
  },
  {
    id: 'edit-03',
    number: '03',
    title: 'Esports & RNTX — Brand Edit',
    subtitle: 'Podcast Story · Kinetic Captions & Montage',
    videoPath: 'videos/editor-spotlight/edit-03.mp4',
  },
];

export const EDITOR_CAPABILITIES = [
  'Advanced After Effects Editing',
  'Cinematic Transitions & Motion Graphics',
  'Professional Colour Grading',
  'Influencer & Creator Reels',
  'Brand Promotional Videos',
];

/**
 * 3D LAYERED CAMPAIGN SHOWCASE — EXACT VERIFIED CAMPAIGNS & FIGURES
 * Image sets mapped strictly in upload order (01 through 09).
 */
export const LAYERED_CAMPAIGNS = [
  {
    id: 'camp-01',
    number: '01',
    name: 'The Derma Co.',
    category: 'Brand',
    views: '80M+',
    imagePath: 'images/campaigns-3d/01-the-derma-co.jpg',
    fit: 'cover',
    imgClass: 'object-cover object-top',
  },
  {
    id: 'camp-02',
    number: '02',
    name: 'Scout',
    category: null,
    views: '30M+',
    imagePath: 'images/campaigns-3d/02-scout.jpg',
    fit: 'cover',
    imgClass: 'object-cover object-top',
  },
  {
    id: 'camp-03',
    number: '03',
    name: 'Dil Dhokha Aur Desire',
    category: 'Web Series',
    views: '20M+',
    imagePath: 'images/campaigns-3d/03-dil-dhokha-aur-desire.jpg',
    fit: 'contain',
    imgClass: 'object-contain',
  },
  {
    id: 'camp-04',
    number: '04',
    name: 'Rock Kacchi',
    category: null,
    views: '10M+',
    imagePath: 'images/campaigns-3d/04-rock-kacchi.jpg',
    fit: 'cover',
    imgClass: 'object-cover object-top',
  },
  {
    id: 'camp-05',
    number: '05',
    name: 'Samruddhi',
    category: null,
    views: '8M+',
    imagePath: 'images/campaigns-3d/05-samruddhi.jpg',
    fit: 'cover',
    imgClass: 'object-cover object-top',
  },
  {
    id: 'camp-06',
    number: '06',
    name: 'GreenSoul',
    category: 'Brand',
    views: '5M+',
    imagePath: 'images/campaigns-3d/06-greensoul.jpg',
    fit: 'contain',
    imgClass: 'object-contain',
  },
  {
    id: 'camp-07',
    number: '07',
    name: 'Veer Hanumana',
    category: 'Song',
    views: '5M+',
    imagePath: 'images/campaigns-3d/07-veer-hanumana.jpg',
    fit: 'contain',
    imgClass: 'object-contain',
  },
  {
    id: 'camp-08',
    number: '08',
    name: 'Nidhi Chaudhary',
    category: null,
    views: '2M+',
    imagePath: 'images/campaigns-3d/08-nidhi-chaudhary.jpg',
    fit: 'cover',
    // Scales past source white sidebars without modifying original file
    imgClass: 'object-cover object-top scale-[1.45]',
  },
  {
    id: 'camp-09',
    number: '09',
    name: 'Rohit Jagasia',
    category: null,
    views: '2M+',
    imagePath: 'images/campaigns-3d/09-rohit-jagasia.jpg',
    fit: 'cover',
    imgClass: 'object-cover object-top',
  },
];

/**
 * VERIFIED INSTAGRAM CAMPAIGN REELS SHOWCASE
 * Sorted strictly from highest views/plays to lowest views/plays.
 * Every figure is transcribed verbatim from the uploaded Instagram screenshots.
 * Reposts are omitted (null) where not shown on the source screenshot.
 */
export const CAMPAIGN_REELS = [
  {
    id: 'campaign-01',
    number: '01',
    account: 'pov_sachu & sachin_edtz',
    rawAccount: 'pov_sachu and sachin_edtz',
    verified: false,
    caption: 'Cuteness Overload <3',
    imagePath: 'images/campaigns/campaign-01-pov-sachu.jpg',
    views: 13769175,
    viewsDisplay: '13,769,175',
    likes: '685,938',
    comments: '899',
    reposts: '7,942',
    shares: '27K',
    saves: '21.7K',
  },
  {
    id: 'campaign-02',
    number: '02',
    account: 'dkreacts.dailly',
    rawAccount: 'dkreacts.dailly',
    verified: true,
    caption: 'Dil Dhokha aur desire on Shemaroo',
    imagePath: 'images/campaigns/campaign-02-dkreacts.jpg',
    views: 6038885,
    viewsDisplay: '6,038,885',
    likes: '23,580',
    comments: '252',
    reposts: '536',
    shares: '43.9K',
    saves: '30.8K',
  },
  {
    id: 'campaign-03',
    number: '03',
    account: 'satyam_ae_2026',
    rawAccount: 'satyam_ae_2026',
    verified: false,
    caption: 'The Derma Co and their love for Arishfa',
    imagePath: 'images/campaigns/campaign-03-satyam.jpg',
    views: 4951184,
    viewsDisplay: '4,951,184',
    likes: '258,833',
    comments: '116',
    reposts: null,
    shares: '6,332',
    saves: '5,944',
  },
  {
    id: 'campaign-04',
    number: '04',
    account: 'himxshu_edits',
    rawAccount: 'himxshu_edits',
    verified: false,
    tag: 'AI content',
    caption: 'When It Comes to Unity, YouTubers Stand Together',
    imagePath: 'images/campaigns/campaign-04-himxshu.jpg',
    views: 4165264,
    viewsDisplay: '4,165,264',
    likes: '400,546',
    comments: '1,924',
    reposts: '4,058',
    shares: '60.8K',
    saves: '11.8K',
  },
  {
    id: 'campaign-05',
    number: '05',
    account: 'rohit._.shetty',
    rawAccount: 'rohit._.shetty',
    verified: false,
    tag: 'AI content',
    caption: null,
    imagePath: 'images/campaigns/campaign-05-rohit-shetty.jpg',
    views: 604552,
    viewsDisplay: '604,552',
    likes: '38,513',
    comments: '185',
    reposts: '237',
    shares: '1,255',
    saves: '840',
  },
  {
    id: 'campaign-06',
    number: '06',
    account: 'kundan_.aep & kundan._4x',
    rawAccount: 'kundan_.aep and kundan._4x',
    verified: false,
    caption: 'Toh Bhar Sambhal Lenge',
    imagePath: 'images/campaigns/campaign-06-kundan.jpg',
    views: 347959,
    viewsDisplay: '347,959',
    likes: '57,077',
    comments: '278',
    reposts: '2,607',
    shares: '4,488',
    saves: '4,555',
  },
  {
    id: 'campaign-07',
    number: '07',
    account: 'say.sureshz_',
    rawAccount: 'say.sureshz_',
    verified: false,
    caption: 'Rohit Bhai Says? Next Show Khatron Ke Khiladi',
    imagePath: 'images/campaigns/campaign-07-say-sureshz.jpg',
    views: 181423,
    viewsDisplay: '181,423',
    likes: '8,248',
    comments: '63',
    reposts: '107',
    shares: '1,319',
    saves: '443',
  },
  {
    id: 'campaign-08',
    number: '08',
    account: 'edit__by_shivam',
    rawAccount: 'edit__by_shivam',
    verified: false,
    caption: 'Mute Pe Bhi Dekh Lete Hai',
    imagePath: 'images/campaigns/campaign-08-edit-by-shivam.jpg',
    views: 117180,
    viewsDisplay: '117,180',
    likes: '2,873',
    comments: '3',
    reposts: '22',
    shares: '439',
    saves: '414',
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
