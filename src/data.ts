import { GalleryItem, FAQ, ServiceItem, PricingCard } from './types';

const COUPLE_PLACEHOLDER_IMAGE = new URL('./assets/couple-placeholder.svg', import.meta.url).href;
const STORYBOOK_PLACEHOLDER_IMAGE = new URL('./assets/storybook-placeholder.svg', import.meta.url).href;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Vintage Classic Polaroids',
    category: 'polaroid',
    categoryLabel: 'Polaroid Prints',
    image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=600',
    description: 'High-gloss premium prints with the timeless, nostalgic white border. Safe-guarded for durability.'
  },
  {
    id: 'g2',
    title: 'Handwritten Custom Caption Polaroid',
    category: 'polaroid',
    categoryLabel: 'Polaroid Prints',
    image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=600',
    description: 'Bespoke Polaroid print with an elegant hand-lettered custom annotation or special date at the bottom margin.'
  },
  {
    id: 'g3',
    title: 'Pocket Mini-Polaroid Stash',
    category: 'mini-polaroid',
    categoryLabel: 'Mini Polaroids',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=600',
    description: 'Adorable credit-card-sized prints designed to take with you in your wallet or decorate phone cases.'
  },
  {
    id: 'g4',
    title: 'Golden Sunset Anniversary Couple Set',
    category: 'polaroid',
    categoryLabel: 'Polaroid Prints',
    image: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=600',
    description: 'Capture your unique romantic journey in high-contrast prints accompanied by beautiful retro-tinted borders.'
  },
  {
    id: 'g5',
    title: 'Confetti & Sparklers Birthday Polaroid Special',
    category: 'polaroid',
    categoryLabel: 'Polaroid Prints',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&q=80&w=600',
    description: 'Make milestone celebrations stand out. Custom captioned Polaroids complete with festive aesthetic packaging.'
  },
  {
    id: 'g6',
    title: 'The Keepsake Polaroid Box Collection',
    category: 'polaroid',
    categoryLabel: 'Polaroid Prints',
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=600',
    description: 'An elegantly wrapped custom gift box with handcrafted Polaroid cards, ribbon, and easel displays.'
  },
  {
    id: 'g7',
    title: 'Custom-Color Frame Border Polaroids',
    category: 'polaroid',
    categoryLabel: 'Polaroid Prints',
    image: 'https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?auto=format&fit=crop&q=80&w=600',
    description: 'Sophisticated custom border styles, choosing from classic off-white, pastel aesthetics, or retro slate colors.'
  },
  {
    id: 'g8',
    title: 'Aesthetic Hanging Fairy-light Polaroid Collection',
    category: 'polaroid',
    categoryLabel: 'Polaroid Prints',
    image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=600',
    description: 'Perfect setup of warm hanging prints designed to give your bedroom an ethereal, cozy vintage atmosphere.'
  },
  {
    id: 'g9',
    title: 'Nostalgia Gift Polaroid Bundle',
    category: 'mini-polaroid',
    categoryLabel: 'Mini Polaroids',
    image: 'https://images.unsplash.com/photo-1511244542835-0870d51624cb?auto=format&fit=crop&q=80&w=600',
    description: 'Complete memory box bundle featuring mini-polaroids, mini-canvas easel stands, and delicate botanies.'
  },
  {
    id: 'g10',
    title: 'Dreamy Couple Keepsake',
    category: 'polaroid',
    categoryLabel: 'Polaroid Prints',
    image: COUPLE_PLACEHOLDER_IMAGE,
    description: 'A cute and romantic custom keepsake Polaroid designed for couple memories and keepsake gift collections.'
  },
  {
    id: 'g11',
    title: 'Whimsical Friendship Polaroid',
    category: 'polaroid',
    categoryLabel: 'Polaroid Prints',
    image: STORYBOOK_PLACEHOLDER_IMAGE,
    description: 'A whimsical friendship-inspired keepsake printed with charming storybook-style character artwork.'
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 's1',
    title: 'Premium Polaroid Printing',
    description: 'Turn your digital snapshots into durable, high-gloss Polaroid prints. Built with authentic borders and professional heavy-weight gloss paper.',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=600',
    priceTag: 'Starting from ₹25 / photo',
    category: 'Printing'
  },
  {
    id: 's2',
    title: 'Customized Border & Captioning',
    description: 'Personalize each Polaroid with elegant custom slate or pastel borders, and custom hand-lettered caption messages or precise dates on margins.',
    image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=600',
    priceTag: 'Custom additions on request',
    category: 'Customization'
  },
  {
    id: 's3',
    title: 'Birthday Celebrations Collection',
    description: 'A curated selection of prints, matching confetti, mini wooden clips, and premium envelopes designed specifically for surprise birthday gifting.',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&q=80&w=600',
    priceTag: 'Perfect for custom surprises',
    category: 'Gifts'
  },
  {
    id: 's4',
    title: 'Couple Polaroid Memory Kits',
    description: 'Showcase your finest milestones together. Pairs a series of classic polaroids with custom date/tag engravings and display hanging wires.',
    image: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=600',
    priceTag: 'Romantic memory collections',
    category: 'Special'
  },
  {
    id: 's5',
    title: 'Handcrafted Polaroid Gift Boxes',
    description: 'Artisanal gift packaging containing custom-printed Polaroids, handwritten messages, mini wooden easel stands, and matching dry botany decorations.',
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=600',
    priceTag: 'Ready-to-gift collections',
    category: 'Gifts'
  },
  {
    id: 's6',
    title: 'Bulk Event Polaroid Runs',
    description: 'Premium bulk photography print packages for weddings, birthday bashes, family reunions, and milestone gatherings with high-volume discount rates.',
    image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=600',
    priceTag: 'Special custom pricing for events',
    category: 'Bulk Orders'
  }
];

export const PRICING_PACKAGES: PricingCard[] = [
  {
    title: 'Basic Polaroid Package',
    price: '₹25',
    description: 'Ideal for small keepsakes, wallet memories, or testing out the premium materials.',
    features: [
      'Genuine heavy-duty gloss paper',
      'Original polaroid style borders',
      'Waterproof coating protection',
      'Fast doorstep delivery',
      'Standard photo optimization'
    ]
  },
  {
    title: 'EverFrame Special Bundle',
    price: '₹200',
    description: 'Our most sought-after selection. Complete set of 10 photos optimized beautifully.',
    features: [
      'Exactly 10 high-gloss Polaroids',
      'Custom handwritten border options',
      'High contrast resolution tuning',
      'Priority express packaging',
      'Complimentary handwritten gift card',
      'Saves ₹50 over separate purchases'
    ],
    isPopular: true,
    offerBadge: '🔥 Special Offer'
  },
  {
    title: 'Bulk Memory Package',
    price: '₹25',
    description: 'Perfect for larger arrays, room wall decors, birthday hangings, or event favors.',
    features: [
      '11 or more photos printed',
      'Flat price rate of ₹25 per item',
      'Optional complimentary hanging rope & mini wooden peg clips',
      'Batch brightness & warmth correction',
      'Insured damage-proof secure packaging'
    ]
  }
];

export const FAQS: FAQ[] = [
  {
    id: 'faq1',
    question: 'How do I send my photos for printing?',
    answer: 'Once you click "Place Order", the system will generate a neat text order summary and direct you to WhatsApp. You can then attach and send your high-resolution digital photos directly to us!'
  },
  {
    id: 'faq2',
    question: 'What is the quality of the polaroid prints?',
    answer: 'We print on premium, heavyweight high-gloss paper with advanced direct-ink technologies. This guarantees brilliant colors, high-contrast imagery, and high durability that protects against moisture and fading.'
  },
  {
    id: 'faq3',
    question: 'Is there a minimum order requirement?',
    answer: 'There is no minimum order! You can order even 1 single print for ₹25.'
  },
  {
    id: 'faq4',
    question: 'How holds the Special Offer of 10 photos for ₹200?',
    answer: 'Yes, if you select exactly 10 photos, the price updates automatically to a discounted flat ₹200. This is our top customer recommendation.'
  },
  {
    id: 'faq5',
    question: 'How long does delivery take?',
    answer: 'We normally process and ship orders within 24 to 48 hours. Depending on your location, city-wide deliveries arrive within 2-4 business days.'
  }
];
