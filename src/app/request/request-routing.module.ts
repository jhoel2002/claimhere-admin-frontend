import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PendingComponent } from './pending/pending.component';
import { AcceptedComponent } from './accepted/accepted.component';
import { RejectedComponent } from './rejected/rejected.component';

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'pendientes',
        title: 'Compra Smart | Reclamos Pendientes',
        component: PendingComponent,
      },
      {
        path: 'aceptados',
        title: 'Compra Smart | Reclamos Aceptados',
        component: AcceptedComponent,
      },
      {
        path: 'rechazados',
        title: 'Compra Smart | Reclamos Rechazados',
        component: RejectedComponent,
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
export class RequestRoutingModule {}
