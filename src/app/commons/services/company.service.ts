import { Injectable } from '@angular/core';
import { Observable, catchError, throwError } from 'rxjs';
import { DataCompany } from '../models/data-company.model';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CompanyService {
  constructor(private http: HttpClient) {}

  getAll(estado: string): Observable<any> {
    return this.http
      .get<any>(
        `${environment.protectUrl}${environment.companyEndpoint}/getAllEmpresas/${estado}`
      )
      .pipe(catchError(this.handleError));
  }

  save(company: DataCompany): Observable<DataCompany> {
    return this.http
      .post<DataCompany>(
        `${environment.protectUrl}${environment.companyEndpoint}/saveEmpresa`,
        company
      )
      .pipe(catchError(this.handleError));
  }

  delete(companyId: number): Observable<any> {
    return this.http
      .delete(
        `${environment.protectUrl}${environment.companyEndpoint}/deleteEmpresa/${companyId}`
      )
      .pipe(catchError(this.handleError));
  }

  updateEmpresa(companyData: DataCompany): Observable<any> {
    return this.http
      .put(
        `${environment.protectUrl}${environment.companyEndpoint}/updateEmpresa`,
        companyData
      )
      .pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'Algo falló. Por favor intente nuevamente.';
    console.log(error.message);
    if(error.status === 409){
      errorMessage = 'La empresa no se pudo eliminar, debido a que tiene reclamos asociados';
    }
    return throwError(() => errorMessage);
  }
}
