import { Injectable } from '@angular/core';
import { Observable, catchError, throwError } from 'rxjs';
import { DataSector } from '../models/data-sector.model';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class SectorService {
  constructor(private http: HttpClient) {}

  getAll(): Observable<DataSector[]> {
    return this.http
      .get<DataSector[]>(
        `${environment.protectUrl}${environment.sectorEndpoint}/getAllSectores`
      )
      .pipe(catchError(this.handleError));
  }
  
  save(sector: DataSector): Observable<DataSector> {
    return this.http
      .post<DataSector>(
        `${environment.protectUrl}${environment.sectorEndpoint}/saveSector`,
        sector
      )
      .pipe(catchError(this.handleError));
  }
  
  update(sectorId: number, sectorData: DataSector): Observable<any> {
    return this.http
      .put(
        `${environment.protectUrl}${environment.sectorEndpoint}/updateSector/${sectorId}`,
        sectorData
      )
      .pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'Algo falló. Por favor intente nuevamente.';
    return throwError(() => errorMessage);
  }
}
