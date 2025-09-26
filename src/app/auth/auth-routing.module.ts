import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { noLoginGuard } from '../commons/guards/nologin.guard';

const routes: Routes = [
  {
    path: '',
    canActivate: [noLoginGuard],
    title: 'Compra Smart | Login',
    component: LoginComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AuthRoutingModule {}
