import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AcceptedEmpresaComponent } from './components/accepted/acceptedEmpresa.component';
import { PendingEmpresaComponent } from './components/pending/pendingEmpresa.component';
import { RejectedEmpresaComponent } from './components/rejected/rejectedEmpresa.component';

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'pendientes',
        title: 'Compra Smart | Empresas Pendientes',
        component: PendingEmpresaComponent,
      },
      {
        path: 'aceptados',
        title: 'Compra Smart | Empresas Aceptados',
        component: AcceptedEmpresaComponent,
      },
      {
        path: 'rechazados',
        title: 'Compra Smart | Empresas Rechazados',
        component: RejectedEmpresaComponent,
      },
      {
        path: '**',
        redirectTo: 'admin',
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
})
export class CompanyRoutingModule {}
