import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'qui-sommes-nous', renderMode: RenderMode.Prerender },
  { path: 'prestations', renderMode: RenderMode.Prerender },
  { path: 'galerie', renderMode: RenderMode.Prerender },
  { path: 'contact', renderMode: RenderMode.Prerender },
  { path: 'commander', renderMode: RenderMode.Prerender },
  { path: 'mentions-legales', renderMode: RenderMode.Prerender },
  { path: '**', renderMode: RenderMode.Server },
];
