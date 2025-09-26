import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertService } from '../commons/services/alert.service';
import { UsuarioService } from '../commons/services/usuario.service';
import { CustomValidations } from '../commons/utils/validators';
import { DataUsuario } from '../commons/models/data-usuario.model';
import { Subscription } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.component.html',
  styleUrls: ['./perfil.component.css']
})
export class PerfilComponent implements OnInit {
  loginError: string = '';
  form!: FormGroup;
  tipoDocumentoSeleccionado: string = '';
  idUsuario?: string;
  score: number = 0;

  paswwordChangesSubscription: Subscription | undefined;

  constructor(
    private fb: FormBuilder,
    private usuariosService: UsuarioService,
    private alertService: AlertService,
    private cdr: ChangeDetectorRef,
    private route: Router,
  ) {
    this.createForm();
  }
  ngOnInit(): void {
    this.usuariosService.findByCorreoUsuario().subscribe((data) => {
      if (data) {
        this.idUsuario = data.idUsuario;
        this.fillForm(data);
      }
    });
    this.onPasswordChanges();
  }

  ngOnDestroy(): void {
    this.paswwordChangesSubscription?.unsubscribe();
  }


  fillForm(data: DataUsuario) {
    this.form.patchValue({
      nombres: data.nombres,
      apellidos: data.apellidos,
      correoUsuario: data.correo,
      rol1: data.roles && data.roles[0] ? data.roles[0] : '',
      rol2: data.roles && data.roles[1] ? data.roles[1] : '',
      tipoDocIdentidad: data.tipoDocIdentidad,
      docIdentidad: data.docIdentidad
    });
  }

  private createForm() {
    this.form = this.fb.group({
      nombres: [''],
      apellidos: [''],
      tipoDocIdentidad: [''],
      docIdentidad: [''],
      correoUsuario: [''],
      rol1: [''],
      rol2: [''],
      actualPasswordUsuario: ['', [Validators.required]],
      passwordUsuario: ['', 
        [
          Validators.required,
          this.validarFortalezaPassword.bind(this),
          this.passwordValidator.bind(this)
        ]
      ],
      confirmacionPassword: ['', [Validators.required, this.confirmPasswordValidator.bind(this)]],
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

  passwordValidator(control: AbstractControl): { [key: string]: boolean } | null {
    const actualPassword = this.form?.get('actualPasswordUsuario')?.value;
    const newPassword= control.value;

    return (newPassword !== actualPassword) ? null : { 'passwordMismatch': true };
  }

  onPasswordChanges(): void{
    this.paswwordChangesSubscription = this.actualPasswordUsuario?.valueChanges.subscribe(newValue => {
      const passwordValue = this.passwordUsuario?.value;
      if (passwordValue === newValue) {
        this.passwordUsuario?.setErrors({ 'passwordMismatch': true });
      } else {
        this.passwordUsuario?.setErrors(null);
      }
    });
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
    formData.idUsuario = this.idUsuario;
    this.usuariosService.updatePerfil(formData).subscribe({
      next: (response) => {
        this.alertService
          .success({
            message: 'Usuario actualizado correctamente.',
          })
          .then(() => {
            this.form.reset();
          this.route.navigate(['/admin/empleados']);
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

  get actualPasswordUsuario(){
    return this.form.get('actualPasswordUsuario');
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
