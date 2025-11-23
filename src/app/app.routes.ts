import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./pages/home/home.page').then(m => m.HomePage),
  },
  {
    path: 'productos',
    loadComponent: () =>
      import('./pages/productos/productos.page').then(m => m.ProductosPage),
  },
  {
    path: 'carrito',
    loadComponent: () =>
      import('./pages/carrito/carrito.page').then(m => m.CarritoPage),
  },
  {
    path: 'sobre-nosotros',
    loadComponent: () =>
      import('./pages/sobre-nosotros/sobre-nosotros.page').then(m => m.SobreNosotrosPage),
  },
  {
    path: '**',
    redirectTo: 'home',
  },
  {
    path: 'ofertas',
    loadComponent: () => import('./pages/ofertas/ofertas.page').then( m => m.OfertasPage)
  },
];
