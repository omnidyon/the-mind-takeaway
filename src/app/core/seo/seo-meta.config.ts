import { SeoMetaDefinition } from '../models/seo-meta.model';

const BASE_URL = 'https://www.themindtakeaway.com';
const DEFAULT_IMAGE = `${BASE_URL}/assets/logo/logo-og.png`;

const defaults: SeoMetaDefinition = {
  title: 'The Mind Takeaway — Leadership Coaching & Development',
  description:
    'The Mind Takeaway empowers leaders, teams, and organisations through coaching, workshops, and leadership development. Based in Berlin and London.',
  ogType: 'website',
  ogImage: DEFAULT_IMAGE,
  twitterCard: 'summary_large_image',
};

export const SEO_CONFIG: Record<string, SeoMetaDefinition> = {
  '/': {
    ...defaults,
    title: 'The Mind Takeaway — Leadership Coaching & Development',
    description:
      'Leadership coaching, workshops, and development programs for individuals, teams, and organisations. Based in Berlin and London.',
    canonicalUrl: BASE_URL,
    ogUrl: BASE_URL,
  },
  '/about': {
    ...defaults,
    title: 'About Us — The Mind Takeaway',
    description:
      'Meet Mira Culic Griffiths and Peter Griffiths — co-founders of The Mind Takeaway. Transformational coaching rooted in decades of leadership experience.',
    canonicalUrl: `${BASE_URL}/about`,
    ogUrl: `${BASE_URL}/about`,
  },
  '/services': {
    ...defaults,
    title: 'Our Services — The Mind Takeaway',
    description:
      'One-to-one coaching, leadership development, training, team coaching, creativity & innovation, employee engagement, retreats, and founder support.',
    canonicalUrl: `${BASE_URL}/services`,
    ogUrl: `${BASE_URL}/services`,
  },
  '/training': {
    ...defaults,
    title: 'Training & Workshops — The Mind Takeaway',
    description:
      'Customised workshops and training to develop essential leadership skills, create safe workplaces, and engage entire organisations.',
    canonicalUrl: `${BASE_URL}/training`,
    ogUrl: `${BASE_URL}/training`,
  },
  '/leadership-development': {
    ...defaults,
    title: 'Leadership Development Programs — The Mind Takeaway',
    description:
      'Structured leadership development programs customised to your organisation. Build leadership capabilities at every level.',
    canonicalUrl: `${BASE_URL}/leadership-development`,
    ogUrl: `${BASE_URL}/leadership-development`,
  },
  '/retreat': {
    ...defaults,
    title: 'Immersive Leadership Retreat — The Mind Takeaway',
    description:
      'A transformational leadership retreat in the French countryside. Slow down, reconnect, gain clarity, and recharge your energy.',
    canonicalUrl: `${BASE_URL}/retreat`,
    ogUrl: `${BASE_URL}/retreat`,
  },
  '/podcast': {
    ...defaults,
    title: 'The Mind Takeaway Podcast — Leadership & Development',
    description:
      'Listen to 159+ episodes on leadership, collaboration, creativity, and workplace culture. Hosted by Peter and Mira Griffiths.',
    canonicalUrl: `${BASE_URL}/podcast`,
    ogUrl: `${BASE_URL}/podcast`,
  },
  '/testimonials': {
    ...defaults,
    title: 'Testimonials — The Mind Takeaway',
    description:
      'Hear from leaders and organisations who have worked with The Mind Takeaway to transform their leadership and workplace culture.',
    canonicalUrl: `${BASE_URL}/testimonials`,
    ogUrl: `${BASE_URL}/testimonials`,
  },
  '/contact': {
    ...defaults,
    title: 'Contact Us — The Mind Takeaway',
    description:
      'Get in touch with The Mind Takeaway to discuss coaching, workshops, leadership development, or retreat enquiries.',
    canonicalUrl: `${BASE_URL}/contact`,
    ogUrl: `${BASE_URL}/contact`,
  },
  '/terms': {
    ...defaults,
    title: 'Terms & Conditions — The Mind Takeaway',
    description: 'Terms and conditions for The Mind Takeaway LTD services.',
    canonicalUrl: `${BASE_URL}/terms`,
    ogUrl: `${BASE_URL}/terms`,
  },
  '/privacy': {
    ...defaults,
    title: 'Privacy Policy — The Mind Takeaway',
    description: 'Privacy policy for The Mind Takeaway LTD.',
    canonicalUrl: `${BASE_URL}/privacy`,
    ogUrl: `${BASE_URL}/privacy`,
  },
};

export const DEFAULT_SEO: SeoMetaDefinition = defaults;
