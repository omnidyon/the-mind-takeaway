import { TeamMember } from '../core/models/team-member.model';

export const TEAM: TeamMember[] = [
  {
    id: 'mira',
    slug: 'mira-culic',
    name: 'Mira Culic Griffiths',
    role: 'Co-Founder, Transformational & Leadership Coach',
    bio: 'Co-Founder, Transformational and Clarity Coach for Leaders, Entrepreneurs & Executive Teams. Consultant to Digital Health and Medical Start-Ups.',
    photo: 'assets/team/mira.jpeg',
    credentials: [
      'BSc Physiotherapy (Medical University of Belgrade)',
      'Advanced Diploma in Clinical Hypnotherapy',
      'Counselling & Psychology',
      'Diploma in Cognitive Behavioural Therapy',
      'Advanced Pain Management',
    ],
    specialisations: [
      'Transformational coaching',
      'Stress and anxiety support',
      'Mental clarity',
      'Leadership development',
      'Digital health consulting',
    ],
    socials: [
      {
        platform: 'linkedin',
        url: 'https://www.linkedin.com/in/mira-culic-griffiths/',
        label: 'Mira on LinkedIn',
      },
    ],
  },
  {
    id: 'peter',
    slug: 'peter-griffiths',
    name: 'Peter Griffiths',
    role: 'Co-Founder, Leadership and Creativity Coach',
    bio: 'Co-Founder, Leadership and Creativity Coach. Mentor at European Innovation Council and SMEs Executive Agency (EISMEA). Women Leadership Programme.',
    photo: 'assets/team/peter.jpeg',
    credentials: [
      'Mentor at European Innovation Council',
      'Author — Diversity and Inclusion in the Start-Up Ecosystem',
      'Professional Musician',
    ],
    specialisations: [
      'Creative problem-solving',
      'Executive coaching',
      'Leadership development',
      'Founder and accelerator support',
      'Innovation mentoring',
    ],
    socials: [
      {
        platform: 'linkedin',
        url: 'https://www.linkedin.com/in/peter-griffiths-coach/',
        label: 'Peter on LinkedIn',
      },
    ],
  },
];
