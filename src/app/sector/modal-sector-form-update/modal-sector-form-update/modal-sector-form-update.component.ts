import {
  Component,
  ElementRef,
  EventEmitter,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DataSector } from 'src/app/commons/models/data-sector.model';
import { AlertService } from 'src/app/commons/services/alert.service';
import { ModalService } from 'src/app/commons/services/modal.service';
import { SectorService } from 'src/app/commons/services/sector.service';
declare var $: any;

@Component({
  selector: 'app-modal-sector-form-update',
  templateUrl: './modal-sector-form-update.component.html',
  styleUrls: ['./modal-sector-form-update.component.css'],
})
export class ModalSectorFormUpdateComponent implements OnInit {
  form!: FormGroup;
  idSector?: number;
  @ViewChild('updateSector') modal?: ElementRef;
  @Output() dataUpdated = new EventEmitter();

  constructor(
    private fb: FormBuilder,
    private modalService: ModalService,
    private sectorService: SectorService,
    private alertService: AlertService
  ) {
    this.createForm();
  }

  ngOnInit(): void {
    this.modalService.getModalData().subscribe((data) => {
      if (data) {
        this.idSector = data.idSector;
        this.fillForm(data);
      }
    });
  }

  fillForm(data: DataSector) {
    this.form.patchValue({
      descripcion: data.descripcion,
      nombreSector: data.nombreSector,
    });
  }

  private createForm() {
    this.form = this.fb.group({
      descripcion: ['', [Validators.required]],
      nombreSector: ['', [Validators.required]],
    });
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const formData = this.form.value;
    if (this.idSector) {
      this.sectorService.update(this.idSector, formData).subscribe({
        next: (response) => {
          this.alertService
            .success({
              message: 'Sector actualizado correctamente.',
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

  get descripcion() {
    return this.form.get('descripcion');
  }

  get nombreSector() {
    return this.form.get('nombreSector');
  }


}
