import { ChangeDetectorRef, Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { AlertService } from 'src/app/commons/services/alert.service';
import { UsuarioService } from 'src/app/commons/services/usuario.service';
import { CustomValidations } from 'src/app/commons/utils/validators';


declare var $: any;

@Component({
  selector: 'app-modal-empleados-form',
  templateUrl: './modal-empleados-form.component.html',
  styleUrls: ['./modal-empleados-form.component.css']
})
export class ModalEmpleadosFormComponent implements OnInit {

  form!: FormGroup;
    @ViewChild('addUsuario') modal?: ElementRef;
    @Output() valueForm = new EventEmitter();

    tipoDocumentoSeleccionado: string = '';
    score: number = 0;
  
    constructor(
      private fb: FormBuilder,
      private usuariosService: UsuarioService,
      private alertService: AlertService,
      private cdr: ChangeDetectorRef
    ) {
      this.createForm();
    }

  ngOnInit(): void {
  }
  private createForm() {
    this.form = this.fb.group({
      nombres: ['', Validators.required],
      apellidos: ['', Validators.required],
      tipoDocIdentidad: ['', [Validators.required]],
      docIdentidad: [
        '',
        [
          Validators.required,
          CustomValidations.invalidDocument(this.tipoDocumentoSeleccionado),
        ],
      ],
      correoUsuario: ['', [Validators.required, Validators.email]],
      passwordUsuario: ['', 
        [
          Validators.required,
          this.validarFortalezaPassword.bind(this)
        ]
      ],
      confirmacionPassword: ['', [Validators.required, this.confirmPasswordValidator.bind(this)]],
      rol: ['', Validators.required]
    });

    this.tipoDocIdentidad?.valueChanges.subscribe((tipo) => {
      this.tipoDocumentoSeleccionado = tipo;
      this.updateDocIdentidadValidation();
    });
  }

  onStrengthChange(score: number){
    this.score = score;
    this.form.get('passwordUsuario')?.updateValueAndValidity();
    this.cdr.detectChanges();
  }

  validarFortalezaPassword(): { [key: string]: boolean } | null {
    return this.score === 100 ? null : { 'passwordStrength': true };
  }

  confirmPasswordValidator(control: AbstractControl): { [key: string]: boolean } | null {
    const password = this.form?.get('passwordUsuario')?.value;
    const confirmPassword = control.value;
  
    return password === confirmPassword ? null : { 'passwordMismatch': true };
  }

  updateDocIdentidadValidation() {
    if (this.docIdentidad) {
      this.docIdentidad.setValidators([
        Validators.required,
        CustomValidations.invalidDocument(this.tipoDocumentoSeleccionado),
      ]);
      this.docIdentidad.updateValueAndValidity();
    }
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const formData = this.form.value;
    this.usuariosService.register(formData).subscribe({
      next: () => {
        this.alertService.success({
          message: 'Usuario Registrado Correctamente.',
        }).then(() => {
          this.form.reset();
          this.valueForm.emit();
          $(this.modal?.nativeElement).modal('hide');
        });
      },
      error: (error) => {
        this.alertService.error({
          message: error,
        });
      },
    });
  }

  get nombres() {
    return this.form.get('nombres');
  }

  get apellidos() {
    return this.form.get('apellidos');
  }

  get tipoDocIdentidad() {
    return this.form.get('tipoDocIdentidad');
  }

  get docIdentidad() {
    return this.form.get('docIdentidad');
  }

  get passwordUsuario(){
    return this.form.get('passwordUsuario');
  }

  get confirmacionPassword(){
    return this.form.get('confirmacionPassword');
  }

  get correoUsuario() {
    return this.form.get('correoUsuario');
  }

  get rol() {
    return this.form.get('rol');
  }
}




