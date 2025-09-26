import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  ViewChild,
} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertService } from 'src/app/commons/services/alert.service';
import { CompanyService } from 'src/app/commons/services/company.service';
declare var $: any;
@Component({
  selector: 'app-modal-form',
  templateUrl: './modal-form.component.html',
  styleUrls: ['./modal-form.component.scss'],
})
export class ModalFormComponent {
  form!: FormGroup;
  @ViewChild('addCompany') modal?: ElementRef;
  @Output() valueForm = new EventEmitter();
  @Input() dataSector!: string[];

  constructor(
    private fb: FormBuilder,
    private companyService: CompanyService,
    private alertService: AlertService
  ) {
    this.createForm();
  }

  private createForm() {
    this.form = this.fb.group({
      ruc: 
      [ '', 
        [
          Validators.required,
          Validators.pattern(/^\d+$/),
          Validators.minLength(11),
          Validators.maxLength(11)
        ]
      ],
      descripcion: ['', [Validators.required]],
      razonSocial: ['', [Validators.required]],
      nombreComercial: ['', [Validators.required]],
      correoContacto: ['', [Validators.required, Validators.email]],
      imageLogo:['',[Validators.required]],
      urlPaginaWeb:['',[Validators.required]],
      sector:['',[Validators.required]]
    });
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const formData = this.form.value;
    this.companyService.save(formData).subscribe({
      next: (response) => {
        this.alertService
          .success({
            message: 'Empresa registrada correctamente.',
          })
          .then(() => {
            this.form.reset();
            this.valueForm.emit();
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

  get ruc() {
    return this.form.get('ruc');
  }

  get descripcion() {
    return this.form.get('descripcion');
  }

  get razonSocial() {
    return this.form.get('razonSocial');
  }

  get nombreComercial() {
    return this.form.get('nombreComercial');
  }

  get correoContacto() {
    return this.form.get('correoContacto');
  }

  get imageLogo(){
    return this.form.get('imageLogo');
  }

  get urlPaginaWeb(){
    return this.form.get('urlPaginaWeb');
  }

  get sector(){
    return this.form.get('sector');
  }
}
