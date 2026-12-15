import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Precios Autos Argentina',
    loadComponent: () => import('./home/home').then((m) => m.Home),
  },
  {
    path: 'jugar/:modo',
    title: '¿Cuál vale más?',
    loadComponent: () => import('./juego/juego').then((m) => m.Juego),
  },
  {
    path: 'creditos',
    title: 'Créditos de las fotos',
    loadComponent: () => import('./creditos/creditos').then((m) => m.Creditos),
  },
  { path: '**', redirectTo: '' },
];
