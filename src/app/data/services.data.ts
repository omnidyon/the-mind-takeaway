import { Service } from '../core/models/service.model';

export const SERVICES: Service[] = [
  {
    id: 'one-to-one-coaching',
    title: 'Executive Coaching',
    slug: 'one-to-one-coaching',
    description:
      'Personal coaching for leaders and executives. Focused on developing leadership skills, self-awareness, and authentic leadership.',
    shortDescription:
      'Personal coaching for leaders and executives focused on self-awareness and authentic leadership.',
    image: 'assets/services/executive-coaching.jpg',
  },
  {
    id: 'team-coaching',
    title: 'Team and Group Coaching',
    slug: 'team-coaching',
    description:
      'Group coaching for high-performance teams. Focus on communication, collaboration, and team dynamics.',
    shortDescription:
      'Group coaching focused on communication, collaboration, and team dynamics.',
    image: 'assets/services/group-coaching.jpg',
  },
  {
    id: 'training-workshops',
    title: 'Workshops and Training',
    slug: 'training',
    description:
      'Customised workshops and training solutions designed to engage everyone in an organisation — from managers to teams — to learn and develop the essential leadership skills required to create safe and inclusive workplaces.',
    shortDescription:
      'Customised workshops to develop essential leadership skills for safe and inclusive workplaces.',
    image: 'assets/services/workshops-training.jpeg',
  },
  {
    id: 'leadership-development',
    title: 'Leadership Development Programmes',
    slug: 'leadership-development',
    description:
      'Structured programs for developing leadership capabilities within organisations. Customised to client needs.',
    shortDescription:
      'Structured programs for developing leadership capabilities, customised to your organisation.',
    image: 'assets/services/leadership-development.jpeg',
  },
];
