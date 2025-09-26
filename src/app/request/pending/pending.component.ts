import { Component, OnInit } from '@angular/core';
import { DataTableColumn } from 'src/app/commons/models/datatable-column.model';
import { DataTableService } from 'src/app/commons/services/data-table.service';
import { RequestService } from 'src/app/commons/services/request.service';

@Component({
  selector: 'app-pending',
  templateUrl: './pending.component.html',
  styleUrls: ['./pending.component.scss'],
})
export class PendingComponent implements OnInit {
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
    this.requestService.getAll('Pendiente').subscribe((data) => {
      this.data = data;
      this.dataTableService.reloadDataTable();
    });
  }

  reloadData() {
    this.loadRequests();
  }
}
