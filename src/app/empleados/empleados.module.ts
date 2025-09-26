import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CommonsModule } from '../commons/commons.module';
import { ReactiveFormsModule } from '@angular/forms';
import { EmpleadosComponent } from './empleados.component';
import { ModalEmpleadosFormComponent } from './modal-empleados-form/modal-empleados-form/modal-empleados-form.component';
import { ModalEmpleadosFormUpdateComponent } from './modal-empleados-form-update/modal-empleados-form-update/modal-empleados-form-update.component';

@NgModule({
  declarations: [EmpleadosComponent, ModalEmpleadosFormComponent, ModalEmpleadosFormUpdateComponent],
  imports: [CommonModule, CommonsModule, ReactiveFormsModule],
})
export class EmpleadosModule {}
