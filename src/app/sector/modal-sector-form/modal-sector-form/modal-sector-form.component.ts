
import { Component, ElementRef, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertService } from 'src/app/commons/services/alert.service';
import { SectorService } from 'src/app/commons/services/sector.service';

declare var $: any;

@Component({
  selector: 'app-modal-sector-form',
  templateUrl: './modal-sector-form.component.html',
  styleUrls: ['./modal-sector-form.component.css']
})
export class ModalSectorFormComponent{


    form!: FormGroup;
    @ViewChild('addSector') modal?: ElementRef;
    @Output() valueForm = new EventEmitter();
  
    constructor(
      private fb: FormBuilder,
      private sectorService: SectorService,
      private alertService: AlertService
    ) {
      this.createForm();
    }
  
    private createForm() {
      this.form = this.fb.group({
        descripcion: ['', Validators.required],
        nombreSector: ['', Validators.required]
      });
    }
    
    onSubmit() {
      if (this.form.invalid) {
        this.form.markAllAsTouched();
        return;
      }
      const formData = this.form.value;
      this.sectorService.save(formData).subscribe({
        next: () => {
          this.alertService.success({
            message: 'Sector Registrado Correctamente.',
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
  
    get descripcion() {
      return this.form.get('descripcion');
    }
  
    get nombreDeSector() {
      return this.form.get('nombreSector');
    }
}

