import { Component } from '@angular/core';
import { DataTableColumn } from '../commons/models/datatable-column.model';
import { ClientService } from '../commons/services/client.service';
import { DataTableService } from '../commons/services/data-table.service';

@Component({
  selector: 'app-client',
  templateUrl: './client.component.html',
  styleUrls: ['./client.component.scss'],
})
export class ClientComponent {
  columns: DataTableColumn[] = [
    { label: 'Tipo de Documento', dataKey: 'tipoDocIdentidad' },
    { label: 'Documento', dataKey: 'docIdentidad' },
    { label: 'Nombres', dataKey: 'nombres' },
    { label: 'Apellidos', dataKey: 'apellidos' },
    { label: 'Correo', dataKey: 'correo' },
  ];
  data: any[] = [];

  constructor(
    private clientService: ClientService,
    private dataTableService: DataTableService
  ) {}

  ngOnInit(): void {
    this.loadClients();
  }

  loadClients() {
    this.clientService.getAll().subscribe((data) => {
      this.data = data;
      this.dataTableService.reloadDataTable();
    });
  }

  reloadData() {
    this.loadClients();
  }
}
