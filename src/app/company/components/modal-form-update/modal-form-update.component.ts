import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DataCompany } from 'src/app/commons/models/data-company.model';
import { AlertService } from 'src/app/commons/services/alert.service';
import { CompanyService } from 'src/app/commons/services/company.service';
import { ModalService } from 'src/app/commons/services/modal.service';

declare var $: any;

@Component({
  selector: 'app-modal-form-update',
  templateUrl: './modal-form-update.component.html',
  styleUrls: ['./modal-form-update.component.scss'],
})
export class ModalFormUpdateComponent implements OnInit {

  form!: FormGroup;
  companyId?: number;
  @ViewChild('updateCompany') modal?: ElementRef;
  @Output() dataUpdated = new EventEmitter();
  @Input() dataSector!: string[];

  @Input() estadoPendiente: boolean = false;
  @Input() estadoAceptado: boolean = false;
  @Input() estadoRechazado: boolean = false;

  constructor(
    private fb: FormBuilder,
    private modalService: ModalService
  ) {
    this.createForm();
  }

  ngOnInit(): void {
    this.modalService.getModalData().subscribe((data) => {
      if (data) {
        this.companyId = data.idEmpresa;
        this.fillForm(data);
      }
    });
  }

  fillForm(data: DataCompany) {
    this.form.patchValue({
      ruc: +data.ruc,
      descripcion: data.descripcion,
      razonSocial: data.razonSocial,
      nombreComercial: data.nombreComercial,
      correoContacto: data.correoContacto,
      imageLogo: data.imageLogo,
      urlPaginaWeb: data.urlPaginaWeb,
      sector: data.sector,
      activa: data.activa
    });
  }

  private createForm() {
    this.form = this.fb.group({
      ruc: ['', [
        Validators.required,
        Validators.pattern(/^\d+$/),
        Validators.minLength(11),
        Validators.maxLength(11)
      ]],
      descripcion: ['', [Validators.required]],
      razonSocial: ['', [Validators.required]],
      nombreComercial: ['', [Validators.required]],
      correoContacto: ['', [Validators.required, Validators.email]],
      imageLogo:['',[Validators.required]],
      urlPaginaWeb:['',[Validators.required]],
      sector:['',[Validators.required]],
      activa:[false]
    });
  }

  closeModal() {
    $(this.modal?.nativeElement).modal('hide');
    this.dataUpdated.emit();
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
  get activa(){
    return this.form.get('activa');
  }
}
