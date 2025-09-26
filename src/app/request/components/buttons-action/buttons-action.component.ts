import { Component, EventEmitter, Input, Output } from '@angular/core';
import { AlertService } from 'src/app/commons/services/alert.service';
import { RequestService } from 'src/app/commons/services/request.service';
@Component({
  selector: 'app-buttons-action',
  templateUrl: './buttons-action.component.html',
  styleUrls: ['./buttons-action.component.scss'],
})
export class ButtonsActionComponent {
  @Input() isPending = false;
  @Input() empresaEstado: String = 'Aceptado';
  @Input() request: any;

  @Output() dataUpdated = new EventEmitter();

  constructor(
    private alertService: AlertService,
    private requestService: RequestService
  ) {}

  udpateStatus(text: string) {
    const statusMap: {
      [key: string]: { status: string; tittle: string; message: string };
    } = {
      Publicar: {
        status: 'Aceptado',
        tittle: 'El reclamo ha sido publicado exitosamente',
        message:
          'Se ha enviado un correo de notificación tanto al cliente como a la empresa involucrada.',
      },
      Rechazar: {
        status: 'Rechazado',
        tittle: 'El reclamo ha sido rechazado',
        message:
          'Se ha enviado un correo de notificación al cliente para informarle sobre esta decisión.',
      },
    };

    const action = statusMap[text];
    this.alertService.confirmAction({ confirmText: text }).then((result) => {
      if (result.isConfirmed) {
        this.requestService
          .updateStatus(this.request.idReclamo, {
            ...this.request,
            estadoActual: action.status,
          })
          .subscribe({
            next: (response) => {
              this.alertService
                .success({
                  title: action.tittle,
                  message: action.message,
                })
                .then(() => {
                  this.dataUpdated.emit();
                });
            },
            error: (error) => {
              this.alertService.error({
                message: error,
              });
            },
          });
      }
    });
  }
}
