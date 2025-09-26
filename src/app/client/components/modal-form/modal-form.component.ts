import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DataClient } from 'src/app/commons/models/data-client.model';
import { AlertService } from 'src/app/commons/services/alert.service';
import { ClientService } from 'src/app/commons/services/client.service';
import { ModalService } from 'src/app/commons/services/modal.service';

declare var $: any;
@Component({
  selector: 'app-modal-form',
  templateUrl: './modal-form.component.html',
  styleUrls: ['./modal-form.component.scss'],
})
export class ModalFormComponent implements OnInit,AfterViewInit {
  form!: FormGroup;
  clientId?: number;

  @ViewChild('updateClient') modal?: ElementRef;
  @Output() dataUpdated = new EventEmitter();
  rolesUsuario: any;

  constructor(
    private fb: FormBuilder,
    private modalService: ModalService,
    private clientService: ClientService,
    private alertService: AlertService
  ) {
    this.createForm();
  }

  ngAfterViewInit(): void {
    $('.select2-multi').select2(
      {
        multiple: true,
        theme: 'bootstrap4',
        maximumSelectionLength: 2,
        minimumSelectionLength: 1,
    })
    $('.select2-multi').on('change', function (e: any) {
      const selectedOptions = $('.select2-multi').val();
  
    if (!selectedOptions.includes('Cliente')) {
        $('.select2-multi').val('Cliente').trigger('change');
      }
    });
  }

  ngOnInit(): void {
    this.modalService.getModalData().subscribe((data) => {
      if (data) {
        this.clientId = data.idCliente;
        this.fillForm(data);
      }
    });

    const usuarioStr = localStorage.getItem('user');
    const usuario = usuarioStr ? JSON.parse(usuarioStr) : null;
    this.rolesUsuario = usuario.roles;
  }

  fillForm(data: DataClient) {
    
    this.form.patchValue({
      tipoDocIdentidad: data.tipoDocIdentidad,
      docIdentidad: data.docIdentidad,
      nombres: data.nombres,
      apellidos: data.apellidos,
      correo: data.correo,
    });
    
    $('.select2-multi').val(data.roles).trigger('change');

    this.tipoDocIdentidad?.disable();
    this.docIdentidad?.disable();
  }

  private createForm() {
    this.form = this.fb.group({
      tipoDocIdentidad: [''],
      docIdentidad: [''],
      nombres: [''],
      apellidos: [''],
      correo: [''],
    });
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const formData = this.form.value;
    if(this.rolesUsuario && this.rolesUsuario.includes('Administrador'))
    {
      formData.rol = '' + $('.select2-multi').val().filter((value: string) => value !== 'Cliente');
    }
    formData.id = this.clientId;
    if (this.clientId) {
      this.clientService.update(formData).subscribe({
        next: (response) => {
          this.alertService
            .success({
              message: 'Cliente actualizado correctamente.',
            })
            .then(() => {
              this.dataUpdated.emit();
              $(this.modal?.nativeElement as any).modal('hide');
            });
        },
        error: (error) => {
          this.alertService.error({
            message: error,
          });
        },
      });
    }
  }

  get tipoDocIdentidad() {
    return this.form.get('tipoDocIdentidad');
  }
  get docIdentidad() {
    return this.form.get('docIdentidad');
  }
  get nombres() {
    return this.form.get('nombres');
  }
  get apellidos() {
    return this.form.get('apellidos');
  }
  get correo() {
    return this.form.get('correo');
  }
}
