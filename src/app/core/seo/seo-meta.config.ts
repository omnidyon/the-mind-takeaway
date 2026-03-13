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
'/leadership-development': {
    ...defaults,
    title: 'Leadership Development Programs — The Mind Takeaway',
    description:
      'Structured leadership development programs customised to your organisation. Build leadership capabilities at every level.',
    canonicalUrl: `${BASE_URL}/leadership-development`,
    ogUrl: `${BASE_URL}/leadership-development`,
  },
  '/team-coaching': {
    ...defaults,
    title: 'Team & Group Coaching — The Mind Takeaway',
    description:
      'Customised group coaching sessions for companies and teams. Improve communication, problem-solving, self-awareness, and accountability.',
    canonicalUrl: `${BASE_URL}/team-coaching`,
    ogUrl: `${BASE_URL}/team-coaching`,
  },
  '/training': {
    ...defaults,
    title: 'Workshops & Training — The Mind Takeaway',
    description:
      'Tailor-made training solutions covering leadership development, communication, diversity & inclusion, psychological safety, and more.',
    canonicalUrl: `${BASE_URL}/training`,
    ogUrl: `${BASE_URL}/training`,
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
  '/ldp-case-study': {
    ...defaults,
    title: 'Leadership Development Case Study — The Mind Takeaway',
    description:
      'See how The Mind Takeaway delivered a leadership development program that transformed team performance and engagement.',
    canonicalUrl: `${BASE_URL}/ldp-case-study`,
    ogUrl: `${BASE_URL}/ldp-case-study`,
  },
  '/mira-culic': {
    ...defaults,
    title: 'Mira Culic — Transformational & Leadership Coach',
    description:
      'Mira Culic Griffiths is a transformational and leadership coach, co-founder of The Mind Takeaway, with a background in physiotherapy, psychotherapy, and counselling.',
    canonicalUrl: `${BASE_URL}/mira-culic`,
    ogUrl: `${BASE_URL}/mira-culic`,
  },
  '/peter-griffiths': {
    ...defaults,
    title: 'Peter Griffiths — Leadership Coach & Creativity Consultant',
    description:
      'Peter Griffiths is a leadership coach, creativity and innovation consultant, and co-founder of The Mind Takeaway. Certified Mentor at the European Innovation Council.',
    canonicalUrl: `${BASE_URL}/peter-griffiths`,
    ogUrl: `${BASE_URL}/peter-griffiths`,
  },
};

export const DEFAULT_SEO: SeoMetaDefinition = defaults;
export const BASE_SEO_URL = BASE_URL;
