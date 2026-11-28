import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/accueil/accueil').then((m) => m.Accueil),
  },
  {
    path: 'qui-sommes-nous',
    loadComponent: () =>
      import('./pages/qui-sommes-nous/qui-sommes-nous').then((m) => m.QuiSommesNous),
  },
  {
    path: 'prestations',
    loadComponent: () => import('./pages/prestations/prestations').then((m) => m.Prestations),
  },
  {
    path: 'galerie',
    loadComponent: () => import('./pages/galerie/galerie').then((m) => m.Galerie),
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact),
  },
  {
    path: 'commander',
    loadComponent: () => import('./pages/commander/commander').then((m) => m.Commander),
  },
  {
    path: 'mentions-legales',
    loadComponent: () =>
      import('./pages/mentions-legales/mentions-legales').then((m) => m.MentionsLegales),
  },
  {
    path: '**',
    loadComponent: () =>
      import('./pages/page-introuvable/page-introuvable').then((m) => m.PageIntrouvable),
  },
];
