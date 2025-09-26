import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DataTableColumn } from '../../models/datatable-column.model';
import { RequestService } from '../../services/request.service';
import { ModalService } from '../../services/modal.service';

@Component({
  selector: 'app-data-table',
  templateUrl: './data-table.component.html',
  styleUrls: ['./data-table.component.scss'],
})
export class DataTableComponent {
  constructor(
    private requestService: RequestService,
    private modalService: ModalService
  ) {}

  @Input() isRequest = false;
  @Input() data: any[] = [];
  @Input() columns: DataTableColumn[] = [];
  @Input() modalType?: 'company' | 'client' | 'sector' | 'empleados';

  @Input() estadoPendiente: boolean = false;
  @Input() estadoAceptado: boolean = false;
  @Input() isEmpleados: boolean = false;

  @Output() dataUpdated = new EventEmitter<number>();

  @Output() itemDelete = new EventEmitter<any>();

  viewRequest(requestId: number) {
    this.requestService.setCurrentRequestId(requestId);
  }

  editItem(item: any) {
    this.modalService.openModalWithData(item);
  }

  deleteItem(item: any){
    this.itemDelete.emit(item);
  }
}
