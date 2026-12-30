import { Routes } from '@angular/router';

import { CASE_STUDIES } from './core/data/case-studies';
import { Shell } from './layout/shell/shell';
import { Home } from './pages/home/home';
import { NotFound } from './shared/not-found/not-found';

const caseStudyRoutes: Routes = CASE_STUDIES.map(({ slug }) => ({
  path: `work/${slug}`,
  loadComponent: () => import('./pages/case-study/case-study').then((m) => m.CaseStudyPage),
  data: { slug },
}));

/**
 * Rotas literais por case, em vez do parâmetro '/:slug': endereço desconhecido
 * cai direto no 404, sem validação à parte.
 */
export const routes: Routes = [
  {
    path: '',
    component: Shell,
    children: [{ path: '', pathMatch: 'full', component: Home }, ...caseStudyRoutes],
  },
  { path: '**', component: NotFound },
];
