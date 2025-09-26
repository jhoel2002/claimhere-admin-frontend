import { Component } from '@angular/core';
import { DataCompany } from 'src/app/commons/models/data-company.model';
import { DataTableColumn } from 'src/app/commons/models/datatable-column.model';
import { AlertService } from 'src/app/commons/services/alert.service';
import { CompanyService } from 'src/app/commons/services/company.service';
import { DataTableService } from 'src/app/commons/services/data-table.service';

@Component({
  selector: 'app-acceptedEmpresa',
  templateUrl: './acceptedEmpresa.component.html',
  styleUrls: ['./acceptedEmpresa.component.scss'],
})
export class AcceptedEmpresaComponent {
  columns: DataTableColumn[] = [
    { label: 'Activa', dataKey: 'activa' },
    { label: 'Imagen', dataKey: 'imageLogo' },
    { label: 'RUC', dataKey: 'ruc' },
    { label: 'Nombre', dataKey: 'nombreComercial' },
    { label: 'Correo', dataKey: 'correoContacto' },
    { label: 'Puntuacion', dataKey: 'promedioPuntuacion' },
    { label: 'Reclamos', dataKey: 'totalReclamos' },
    { label: 'Sector', dataKey: 'sector' },
  ];

  data: DataCompany[] = [];
  dataSector: any[] = [];

  constructor(
    private companyService: CompanyService,
    private dataTableService: DataTableService,
    private alertService:AlertService
  ) {}


  ngOnInit(): void {
    this.loadRequests();
  }

  deleteEmpresa(empresa: any){
    this.alertService.confirmAction({ confirmText: 'Eliminar Empresa'}).then((result) => {
      if (result.isConfirmed) {
        this.companyService
          .delete(empresa.idEmpresa)
          .subscribe({
            next: () => {
              this.alertService
                .success({
                  title: "Empresa eliminada exitosamente.",
                  message: "La empresa se eliminara junto con su reclamo pendiente",
                })
                .then(() => {
                  this.reloadData();
                });
            },
            error: (error) => {
              this.alertService.error({
                message: error,
              });
            },
          });
      }
    });
  }

  loadRequests() {
    this.companyService.getAll("AceptadoEmpresa").subscribe(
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
