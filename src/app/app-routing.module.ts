import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EmptyComponent } from './commons/components/generic/empty/empty.component';
import { LayoutComponent } from './commons/components/generic/layout/layout.component';
import { ClientComponent } from './client/client.component';
import { loginGuard } from './commons/guards/login.guard';
import { SectorComponent } from './sector/sector.component';
import { EmpleadosComponent } from './empleados/empleados.component';
import { PerfilComponent } from './perfil/perfil.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'admin/reclamos',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadChildren: () => import('./auth/auth.module').then((m) => m.AuthModule),
  },
  {
    path: 'admin',
    canActivate: [loginGuard],
    children: [
      {
        path: '',
        component: LayoutComponent,
        title: 'Compra Smart | Menu',
        canActivate: [loginGuard],
        children: [
          {
            path: '',
            component: EmptyComponent,
          },
        ],
      },
      {
        path: 'clientes',
        component: LayoutComponent,
        title: 'Compra Smart | Clientes',
        canActivate: [loginGuard],
        children: [
          {
            path: '',
            component: ClientComponent,
          },
        ],
      },
      {
        path: 'empresas',
        component: LayoutComponent,
        canActivate: [loginGuard],
        loadChildren: () =>
          import('./company/company.module').then((m) => m.CompanyModule),
      },
      {
        path: 'reclamos',
        component: LayoutComponent,
        canActivate: [loginGuard],
        loadChildren: () =>
          import('./request/request.module').then((m) => m.RequestModule),
      },
      {
        path: 'sector',
        component: LayoutComponent,
        title: 'Compra Smart | Sectores',
        canActivate: [loginGuard],
        children: [
          {
            path: '',
            component: SectorComponent,
          },
        ],
      },

      {
        path: 'empleados',
        component: LayoutComponent,
        title: 'Compra Smart | Empleados',
        canActivate: [loginGuard],
        children: [
          {
            path: '',
            component: EmpleadosComponent,
          },
        ],
      },
      
      {
        path: 'perfil',
        component: LayoutComponent,
        title: 'Compra Smart | Perfil',
        canActivate: [loginGuard],
        children: [
          {
            path: '',
            component: PerfilComponent,
          },
        ],
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'admin/reclamos',
  },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
})
export class AppRoutingModule {}
