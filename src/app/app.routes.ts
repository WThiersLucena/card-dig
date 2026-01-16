import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'hamburgeria',
    loadComponent: () => import('./pages/hamburgeria/hamburgeria.component').then(m => m.HamburgeriaComponent)
  },
  {
    path: 'pizzaria',
    loadComponent: () => import('./pages/pizzaria/pizzaria.component').then(m => m.PizzariaComponent)
  },
  {
    path: 'japa',
    loadComponent: () => import('./pages/japa/japa.component').then(m => m.JapaComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
