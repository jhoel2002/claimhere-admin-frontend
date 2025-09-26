import { Component } from '@angular/core';
import { DataTableColumn } from '../commons/models/datatable-column.model';
import { DataTableService } from '../commons/services/data-table.service';
import { SectorService } from '../commons/services/sector.service';


@Component({
  selector: 'app-sector',
  templateUrl: './sector.component.html',
  styleUrls: ['./sector.component.css']
})
export class SectorComponent {

  columns: DataTableColumn[] = [
  
    { label: 'Descripcion', dataKey: 'descripcion' },
    { label: 'Nombre de sector', dataKey: 'nombreSector' },
  ];

  data: any[] = [];

  constructor(
    private sectorService: SectorService,
    private dataTableService: DataTableService
  ) {}

  ngOnInit(): void {
    this.loadRequests();
  }

  loadRequests() {
    this.sectorService.getAll().subscribe((data) => {
      this.data = data;
      this.dataTableService.reloadDataTable();
    });
  }

  reloadData() {
    this.loadRequests();
  }

}


