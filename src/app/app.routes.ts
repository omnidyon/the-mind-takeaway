import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
  },
  {
    path: 'about',
    loadComponent: () => import('./features/about/about').then((m) => m.About),
  },
  {
    path: 'services',
    loadComponent: () => import('./features/services/services').then((m) => m.Services),
  },
{
    path: 'leadership-development',
    loadComponent: () =>
      import('./features/leadership-development/leadership-development').then(
        (m) => m.LeadershipDevelopment
      ),
  },
  {
    path: 'team-coaching',
    loadComponent: () =>
      import('./features/team-coaching/team-coaching').then((m) => m.TeamCoaching),
  },
  {
    path: 'training',
    loadComponent: () => import('./features/training/training').then((m) => m.Training),
  },
  {
    path: 'retreat',
    loadComponent: () => import('./features/retreat/retreat').then((m) => m.Retreat),
  },
  {
    path: 'podcast',
    loadComponent: () => import('./features/podcast/podcast').then((m) => m.Podcast),
  },
  {
    path: 'podcast/:slug',
    loadComponent: () =>
      import('./features/podcast-episode/podcast-episode').then((m) => m.PodcastEpisodePage),
  },
  {
    path: 'testimonials',
    loadComponent: () =>
      import('./features/testimonials/testimonials').then((m) => m.Testimonials),
  },
  {
    path: 'contact',
    loadComponent: () => import('./features/contact/contact').then((m) => m.Contact),
  },
  {
    path: 'terms',
    loadComponent: () => import('./features/terms/terms').then((m) => m.Terms),
  },
  {
    path: 'privacy',
    loadComponent: () => import('./features/privacy/privacy').then((m) => m.Privacy),
  },
  {
    path: 'ldp-case-study',
    loadComponent: () =>
      import('./features/case-study-ldp/case-study-ldp').then((m) => m.CaseStudyLdp),
  },
  {
    path: 'mira-culic',
    loadComponent: () =>
      import('./features/mira-culic/mira-culic').then((m) => m.MiraCulic),
  },
  {
    path: 'peter-griffiths',
    loadComponent: () =>
      import('./features/peter-griffiths/peter-griffiths').then((m) => m.PeterGriffiths),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
