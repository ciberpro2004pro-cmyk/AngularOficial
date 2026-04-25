import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Dashboard } from './components/dashboard/dashboard'; // Importa el nuevo
import { SocioListComponent } from './components/socio-list/socio-list';
import { PuestoList } from './components/puesto-list/puesto-list';

export const routes: Routes = [
  { path: 'login', component: Login },
  { 
    path: 'dashboard', 
    component: Dashboard,
    children: [
      // Al entrar a /dashboard/socios se carga el componente
      { path: 'socios', component: SocioListComponent }, 
      { path: 'puestos', component: PuestoList },
      // Esta línea es la que evita el espacio en blanco si entras solo a /dashboard
      { path: '', redirectTo: 'socios', pathMatch: 'full' } 
    ]
  },
  { path: '', redirectTo: '/login', pathMatch: 'full' }
];