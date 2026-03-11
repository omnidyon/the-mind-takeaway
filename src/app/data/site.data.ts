import { NavLink } from '../core/models/nav-link.model';

export const SITE_NAME = 'The Mind Takeaway';
export const SITE_TAGLINE = 'Leadership Coaching & Development';

export const COMPANY = {
  name: 'The Mind Takeaway LTD',
  companyNumber: '11299982',
  registeredOffice:
    '2185 Davenport House, 261 Bolton Road, Greater Manchester, BL8 2NZ, United Kingdom',
  founded: 2018,
  locations: ['Berlin', 'London'],
  email: 'hello@themindtakeaway.com',
  website: 'https://www.themindtakeaway.com',
};

export const SOCIAL_LINKS = {
  linkedin: 'https://www.linkedin.com/company/the-mind-takeaway-ltd/',
  facebook: 'https://www.facebook.com/themindtakeaway/',
  instagram: 'https://www.instagram.com/themindtakeaway/',
  youtube: 'https://www.youtube.com/@themindtakeaway',
  spotify: 'https://open.spotify.com/show/themindtakeaway',
  applePodcasts: 'https://podcasts.apple.com/podcast/id1472957490',
};

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Training', path: '/training' },
  { label: 'Retreat', path: '/retreat' },
  { label: 'Podcast', path: '/podcast' },
  { label: 'Contact', path: '/contact' },
];

export const FOOTER_LINKS = {
  company: [
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Testimonials', path: '/testimonials' },
    { label: 'Contact', path: '/contact' },
  ],
  resources: [
    { label: 'Podcast', path: '/podcast' },
    { label: 'Retreat', path: '/retreat' },
  ],
  legal: [
    { label: 'Terms & Conditions', path: '/terms' },
    { label: 'Privacy Policy', path: '/privacy' },
  ],
};
