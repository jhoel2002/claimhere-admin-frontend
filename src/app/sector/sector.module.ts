import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CommonsModule } from '../commons/commons.module';
import { ReactiveFormsModule } from '@angular/forms';
import { SectorComponent } from './sector.component';
import { ModalSectorFormComponent } from './modal-sector-form/modal-sector-form/modal-sector-form.component';
import { ModalSectorFormUpdateComponent } from './modal-sector-form-update/modal-sector-form-update/modal-sector-form-update.component';

@NgModule({
  declarations: [SectorComponent, ModalSectorFormComponent, ModalSectorFormUpdateComponent],
  imports: [CommonModule, CommonsModule, ReactiveFormsModule],
})
export class SectorModule {}
