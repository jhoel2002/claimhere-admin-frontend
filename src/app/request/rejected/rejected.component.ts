import { Component } from '@angular/core';
import { DataTableColumn } from 'src/app/commons/models/datatable-column.model';
import { DataTableService } from 'src/app/commons/services/data-table.service';
import { RequestService } from 'src/app/commons/services/request.service';

@Component({
  selector: 'app-rejected',
  templateUrl: './rejected.component.html',
  styleUrls: ['./rejected.component.scss'],
})
export class RejectedComponent {
  columns: DataTableColumn[] = [
    { label: 'Código', dataKey: 'codigo' },
    { label: 'Título del Reclamo', dataKey: 'titulo' },
    { label: 'Cliente', dataKey: 'nombreCliente' },
    { label: 'Correo', dataKey: 'correo' },
    { label: 'Empresa', dataKey: 'nombreEmpresa' },
    { label: 'Puntuacion', dataKey: 'puntuacion' },
  ];
  data: any[] = [];

  constructor(
    private requestService: RequestService,
    private dataTableService: DataTableService
  ) {}

  ngOnInit(): void {
    this.loadRequests();
  }

  loadRequests() {
    this.requestService.getAll('Rechazado').subscribe((data) => {
      this.data = data;
      this.dataTableService.reloadDataTable();
    });
  }

  reloadData() {
    this.loadRequests();
  }
}
