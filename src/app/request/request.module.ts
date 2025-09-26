import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RequestRoutingModule } from './request-routing.module';
import { AcceptedComponent } from './accepted/accepted.component';
import { PendingComponent } from './pending/pending.component';
import { CommonsModule } from '../commons/commons.module';
import { ModalViewComponent } from './components/modal-view/modal-view.component';
import { FileCardComponent } from './components/file-card/file-card.component';
import { ButtonsActionComponent } from './components/buttons-action/buttons-action.component';
import { RejectedComponent } from './rejected/rejected.component';

@NgModule({
  declarations: [
    AcceptedComponent,
    PendingComponent,
    ModalViewComponent,
    FileCardComponent,
    ButtonsActionComponent,
    RejectedComponent,
  ],
  imports: [CommonModule, RequestRoutingModule, CommonsModule],
})
export class RequestModule {}
