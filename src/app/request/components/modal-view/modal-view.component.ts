import { Component, ElementRef, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild } from '@angular/core';
import { Request } from 'src/app/commons/models/request.model';
import { RequestService } from 'src/app/commons/services/request.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { ModalService } from 'src/app/commons/services/modal.service';
declare var $: any;

@Component({
  selector: 'app-modal-view',
  templateUrl: './modal-view.component.html',
  styleUrls: ['./modal-view.component.scss'],
})
export class ModalViewComponent implements OnInit, OnDestroy {
  requestDetails?: Request | undefined;
  @Input() isPending = false;
  @Input() isAccepted = false;
  @Output() dataUpdated = new EventEmitter();
  @ViewChild('viewRequest') modal: ElementRef | undefined;

  loading: boolean = false;
  estadoEmpresa: String='Aceptado';

  private ngUnsubscribe = new Subject();

  constructor(private requestService: RequestService) {}

  ngOnInit(): void {
    this.loading = true;  
    this.requestService.getCurrentRequestId()
      .pipe(
        takeUntil(this.ngUnsubscribe)
      )
      .subscribe((id) => {
        if (id) {
          this.requestDetails = undefined;
          this.requestService.findById(id)
            .pipe(
              takeUntil(this.ngUnsubscribe)
            )
            .subscribe((request) => {
              this.requestDetails = request;
              this.estadoEmpresa = request.estadoEmpresa;
              this.loading = false;
            });
        }
      });
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe.next(null);
    this.ngUnsubscribe.complete();
  }

  closeModal() {
    $(this.modal?.nativeElement).modal('hide');
    this.dataUpdated.emit();
  }

}
