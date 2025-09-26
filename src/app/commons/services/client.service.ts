import { Injectable } from '@angular/core';
import { Observable, catchError, throwError } from 'rxjs';
import { DataClient } from '../models/data-client.model';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ClientService {
  constructor(private http: HttpClient) {}

  getAll(): Observable<DataClient[]> {
    return this.http
      .get<DataClient[]>(
        `${environment.protectUrl}${environment.clientEndpoint}/getAllClientes`
      )
      .pipe(catchError(this.handleError));
  }

  update(clientData: DataClient): Observable<any> {
    return this.http
      .put(
        `${environment.protectUrl}${environment.clientEndpoint}/updateClienteAdmin`,
        clientData
      )
      .pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'Algo falló. Por favor intente nuevamente.';
    if (error.status === 409) {
      errorMessage = 'El correo ya está registrado en el sistema.';
    }
    return throwError(() => errorMessage);
  }
}
