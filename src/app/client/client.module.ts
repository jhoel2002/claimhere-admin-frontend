import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CommonsModule } from '../commons/commons.module';
import { ClientComponent } from './client.component';
import { RequestModule } from '../request/request.module';
import { ModalFormComponent } from './components/modal-form/modal-form.component';
import { ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [ClientComponent, ModalFormComponent],
  imports: [CommonModule, CommonsModule, ReactiveFormsModule],
})
export class ClientModule {}
