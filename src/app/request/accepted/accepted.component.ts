import { Component } from '@angular/core';
import { DataTableColumn } from 'src/app/commons/models/datatable-column.model';
import { DataTableService } from 'src/app/commons/services/data-table.service';
import { RequestService } from 'src/app/commons/services/request.service';

@Component({
  selector: 'app-accepted',
  templateUrl: './accepted.component.html',
  styleUrls: ['./accepted.component.scss'],
})
export class AcceptedComponent {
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
    this.requestService.getAll('Aceptado').subscribe((data) => {
      this.data = data;
      this.dataTableService.reloadDataTable();
    });
  }

  reloadData() {
    this.loadRequests();
  }
}
