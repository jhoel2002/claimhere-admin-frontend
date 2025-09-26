import { Injectable } from '@angular/core';
declare var $: any;
@Injectable({
  providedIn: 'root',
})
export class DataTableService {
  private readonly selector = '#dataTable-1';
  reloadDataTable(): void {
    if ($.fn.DataTable.isDataTable(this.selector)) {
      $(this.selector).DataTable().clear().destroy();
    }

    setTimeout(() => {
      $(this.selector).DataTable({
        autoWidth: true,
        lengthMenu: [
          [16, 32, 64, -1],
          [16, 32, 64, 'All'],
        ],
      });
    }, 0);
  }
}
