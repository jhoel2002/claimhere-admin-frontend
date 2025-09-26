import { Component, OnInit } from '@angular/core';
import { DataCompany } from 'src/app/commons/models/data-company.model';
import { DataTableColumn } from 'src/app/commons/models/datatable-column.model';
import { CompanyService } from 'src/app/commons/services/company.service';
import { DataTableService } from 'src/app/commons/services/data-table.service';

@Component({
  selector: 'app-pendingEmpresa',
  templateUrl: './pendingEmpresa.component.html',
  styleUrls: ['./pendingEmpresa.component.scss'],
})
export class PendingEmpresaComponent implements OnInit {
  columns: DataTableColumn[] = [
    { label: 'Imagen', dataKey: 'imageLogo' },
    { label: 'RUC', dataKey: 'ruc' },
    { label: 'Razon Social', dataKey: 'razonSocial' },
    { label: 'Nombre', dataKey: 'nombreComercial' },
    { label: 'Correo', dataKey: 'correoContacto' },
  ];

  data: DataCompany[] = [];
  dataSector: string[] = [];

  constructor(
    private companyService: CompanyService,
    private dataTableService: DataTableService
  ) {}

  ngOnInit(): void {
    this.loadRequests();
  }

  loadRequests() {
    this.companyService.getAll("PendienteEmpresa").subscribe(
      (data) => {
        this.data = data.empresas;
        this.dataSector = data.sectores; 
  
        this.dataTableService.reloadDataTable();
      });
  }

  reloadData() {
    this.loadRequests();
  }
}
