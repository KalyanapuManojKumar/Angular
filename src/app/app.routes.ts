import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    title: 'Angular-Home',
    path: '',
    loadComponent: () => import('./components/cards/cards').then((c) => c.Cards),
  },
  {
    title: 'Data Binding',
    path: 'data-binding',
    loadComponent: () => import('./data-binding/data-binding').then((c) => c.DataBinding),
  },
  {
    title: 'Pipes',
    path: 'pipes',
    loadComponent: () => import('./pipes/pipes-demo/pipes-demo').then((c) => c.PipesDemo),
  },
  {
    title: 'Directives',
    path: 'directives',
    loadComponent: () =>
      import('./directives/directives-demo/directives-demo').then((c) => c.DirectivesDemo),
  },
  {
    title: 'Services',
    path: 'services',
    loadComponent: () => import('./services/users/users').then((c) => c.Users),
  },
  {
    title: 'Http',
    path: 'http',
    loadComponent: () => import('./http/http-demo/http-demo').then((c) => c.HttpDemo),
  },
  {
    title: 'Rxjs',
    path: 'rxjs',
    loadComponent: () => import('./rxjs/rxjs-demo/rxjs-demo').then((c) => c.RxjsDemo),
  },
  {
    title: 'Forms',
    path: 'forms',
    loadComponent: () => import('./forms/forms-demo/forms-demo').then((c) => c.FormsDemo),
  },
  {
    title: 'Hooks',
    path: 'hooks',
    loadComponent: () =>
      import('./hooks/lifecycle-hooks/lifecycle-hooks').then((c) => c.LifecycleHooks),
  },
  {
    title: 'Params-Queries',
    path: 'routes',
    loadChildren: () => import('./routes/users.routes').then((r) => r.routes),
  },
  {
    title: 'Guards',
    path: 'guards',
    loadChildren: () => import('./guards/guard.routes').then((g) => g.routes),
  },
  {
    title: 'Resolvers',
    path: 'resolver',
    loadChildren: () => import('./resolvers/resolver.routes').then((r) => r.routes),
  },
  {
    title: 'Change Detection',
    path: 'change-detection',
    loadComponent: () =>
      import('./change-detection/parent-component/parent-component').then((c) => c.ParentComponent),
  },
  {
    title: 'Signal',
    path: 'signals',
    loadComponent: () => import('./signals/signals-demo/signals-demo').then((c) => c.SignalsDemo),
  },
  {
    title: 'NgRx',
    path: 'ngrx',
    loadComponent: () => import('./ngrx/ngrx-demo/ngrx-demo').then((c) => c.NgrxDemo),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
