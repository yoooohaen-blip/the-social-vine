/**
 * THE SOCIAL VINE STUDIO — OFFICIAL PRICING & MONTHLY RETAINERS DATA
 * Centralized, editable configuration for agency packages and add-on services.
 */

export const PRICING_PACKAGES = [
  {
    id: 'starter',
    number: '01',
    name: 'Starter',
    subtitle: 'BUILD YOUR PRESENCE',
    price: 11999,
    formattedPrice: '₹11,999',
    period: '/ month',
    popular: false,
    badge: null,
    summary: 'Ideal for emerging brands establishing a consistent, high-aesthetic social foundation.',
    deliverables: [
      { count: '04', label: 'REELS', description: 'short, engaging videos' },
      { count: '06', label: 'POSTS', description: 'feed posts / creatives' },
      { count: '07', label: 'STORIES', description: 'daily engagement' }
    ],
    features: [
      'Instagram profile optimization',
      'Basic audience engagement',
      'Monthly performance report'
    ],
    cta: 'Choose Starter'
  },
  {
    id: 'growth',
    number: '02',
    name: 'Growth',
    subtitle: 'EXPAND YOUR REACH',
    price: 23999,
    formattedPrice: '₹23,999',
    period: '/ month',
    popular: true,
    badge: 'MOST POPULAR',
    summary: 'Engineered for scaling brands seeking aggressive organic distribution and audience loyalty.',
    deliverables: [
      { count: '07', label: 'REELS', description: 'short, engaging videos' },
      { count: '09', label: 'POSTS', description: 'feed posts / creatives' },
      { count: '11', label: 'STORIES', description: 'daily engagement' }
    ],
    features: [
      'Everything in Starter',
      'Content planning & strategy',
      'Captions & hashtags'
    ],
    cta: 'Choose Growth'
  },
  {
    id: 'premium',
    number: '03',
    name: 'Premium',
    subtitle: 'MAXIMUM IMPACT',
    price: 34999,
    formattedPrice: '₹34,999',
    period: '/ month',
    popular: false,
    badge: null,
    summary: 'Full-spectrum creative direction, high-cadence production, and priority agency leadership.',
    deliverables: [
      { count: '10', label: 'REELS', description: 'short, engaging videos' },
      { count: '12', label: 'POSTS', description: 'feed posts / creatives' },
      { count: '14', label: 'STORIES', description: 'daily engagement' }
    ],
    features: [
      'Everything in Growth',
      'Priority support'
    ],
    cta: 'Choose Premium'
  }
];

export const REEL_ADDON = {
  id: 'single-reel',
  number: '04',
  tag: 'ADD-ON · VIDEO',
  title: 'SINGLE REEL.',
  description: 'One short, engaging video.',
  details: 'One short, engaging video crafted with editorial pacing, crisp color grading, and scroll-stopping hooks tailored for organic reach.',
  priceRange: '₹3,000 – ₹4,500',
  period: '/ reel',
  cta: 'Enquire About a Reel'
};

export const SHOOT_ADDON = {
  id: 'model-shoot',
  number: '05',
  tag: 'ADD-ON · PRODUCTION',
  title: 'ON-SITE MODEL SHOOT.',
  description: 'Professional on-location photoshoot.',
  details: 'High-concept creative direction, studio lighting, professional model staging, and color-graded editorial stills ready for high-conversion campaigns.',
  priceRange: '₹3,500 – ₹5,000',
  period: '/ session',
  cta: 'Enquire About a Shoot'
};
