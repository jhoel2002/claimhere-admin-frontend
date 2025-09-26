import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CommonsModule } from '../commons/commons.module';
import { ModalFormComponent } from './components/modal-form/modal-form.component';
import { ReactiveFormsModule } from '@angular/forms';
import { ModalFormUpdateComponent } from './components/modal-form-update/modal-form-update.component';
import { AcceptedEmpresaComponent } from './components/accepted/acceptedEmpresa.component';
import { PendingEmpresaComponent } from './components/pending/pendingEmpresa.component';
import { RejectedEmpresaComponent } from './components/rejected/rejectedEmpresa.component';
import { CompanyRoutingModule } from './company-routing.module';
import { ButtonsActionEmpresaComponent } from './components/buttons-action-Empresa/buttons-action-Empresa.component';

@NgModule({
  declarations: [
    ModalFormComponent, 
    ModalFormUpdateComponent,
    AcceptedEmpresaComponent,
    PendingEmpresaComponent,
    RejectedEmpresaComponent,
    ButtonsActionEmpresaComponent
  ],
  imports: [CommonModule, CommonsModule, ReactiveFormsModule, CompanyRoutingModule],
})
export class CompanyModule {}
