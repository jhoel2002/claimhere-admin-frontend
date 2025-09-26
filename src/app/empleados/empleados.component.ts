import { Component } from '@angular/core';
import { DataTableColumn } from '../commons/models/datatable-column.model';
import { DataTableService } from '../commons/services/data-table.service';
import { UsuarioService } from '../commons/services/usuario.service';
import { AlertService } from '../commons/services/alert.service';


@Component({
  selector: 'app-sector',
  templateUrl: './empleados.component.html',
  styleUrls: ['./empleados.component.css']
})
export class EmpleadosComponent {

  columns: DataTableColumn[] = [
    { label: 'Nombre de Usuario', dataKey: 'nombreUsuario' },
    { label: 'Correo', dataKey: 'correo'},
    { label: 'Rol', dataKey: 'rol' },
  ];

  data: any[] = [];

  constructor(
    private usuarioService: UsuarioService,
    private dataTableService: DataTableService,
    private alertService: AlertService
  ) {}

  ngOnInit(): void {
    this.loadRequests();
  }

  loadRequests() {
    this.usuarioService.getAll().subscribe((data) => {
      this.data = data;
      this.dataTableService.reloadDataTable();
    });
  }

  deleteEmpleado(usuario: any) {
    this.alertService.confirmAction({ confirmText: 'Eliminar Usuario'}).then((result) => {
      if (result.isConfirmed) {
        this.usuarioService
          .delete(usuario.idUsuario, usuario.rol)
          .subscribe({
            next: (response) => {
              this.alertService
                .success({
                  title: "Rol de usuario eliminado exitosamente.",
                  message: "Se eliminara el rol " +usuario.rol+ " para este Usuario ",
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

  reloadData() {
    this.loadRequests();
  }
  

}


