import { Component, EventEmitter, Input, Output } from '@angular/core';
import { AlertService } from 'src/app/commons/services/alert.service';
import { CompanyService } from 'src/app/commons/services/company.service';
import { RequestService } from 'src/app/commons/services/request.service';
@Component({
  selector: 'app-button-action-Empresa',
  templateUrl: './buttons-action-Empresa.component.html',
  styleUrls: ['./buttons-action-Empresa.component.scss'],
})
export class ButtonsActionEmpresaComponent {
  @Input() estadoPendiente = false;
  @Input() estadoAceptado = false;
  @Input() estadoRechazado = false;

  @Input() form: any;
  @Input() companyId: any;

  @Output() dataUpdated = new EventEmitter();

  constructor(
    private alertService: AlertService,
    private companyService: CompanyService
  ) {}

  udpateStatus(text: string) {
    if (this.form.invalid && text !== 'Rechazar') {
      this.form.markAllAsTouched();
      return ;
    }
    
    const statusMap: {
      [key: string]: { value:string; status: string; tittle: string; message: string };
    } = {
      Guardar: {
        value: 'AceptadoEmpresa',
        status: 'Guardado',
        tittle: 'La empresa ha sido actualizada',
        message:
          'Se modificaran los datos actualizados en la pagina principal exitosamente.',
      },
      Rechazar: {
        value: 'RechazadoEmpresa',
        status: 'Rechazado',
        tittle: 'La empresa ha sido rechazada',
        message:
          'Se movera la empresa y su reclamo asociado, a la seccion de rechazados.',
      },
      Publicar: {
        value: 'AceptadoEmpresa',
        status: 'Aceptado',
        tittle: 'La empresa ha sido Aceptada',
        message:
          'Se movera la empresa a la seccion de aceptados.',
      },
    };

    const action = statusMap[text];
    const formData = this.form.value;
    formData.estado = action.value;
    formData.id = this.companyId;
    this.alertService.confirmAction({ confirmText: text + " Empresa"}).then((result) => {
      if (result.isConfirmed) {
        this.companyService
          .updateEmpresa(this.form.value)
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
