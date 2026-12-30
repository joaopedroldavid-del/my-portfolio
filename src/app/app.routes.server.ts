import { RenderMode, ServerRoute } from '@angular/ssr';

import { CASE_STUDIES } from './core/data/case-studies';

const caseStudyRoutes: ServerRoute[] = CASE_STUDIES.map(({ slug }) => ({
  path: `work/${slug}`,
  renderMode: RenderMode.Prerender,
}));

/**
 * Modo de renderização por rota.
 *
 * Tudo o que é conhecido em build time é prerenderizado. Não existe
 * `RenderMode.Server` aqui porque, com `outputMode: 'static'`, não há servidor
 * Node em produção.
 */
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  ...caseStudyRoutes,
  // Rotas desconhecidas não podem ser enumeradas em build time. `Client` entrega
  // a casca e monta o 404 no browser — é o que dispensa `getPrerenderParams`.
  { path: '**', renderMode: RenderMode.Client },
];
