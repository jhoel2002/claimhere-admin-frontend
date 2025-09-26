import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../environments/environment';
import { BehaviorSubject, Observable, Subject, catchError, throwError } from 'rxjs';
import { Request } from '../models/request.model';

@Injectable({
  providedIn: 'root',
})
export class RequestService {
  private requestId = new Subject<number | null>();

  constructor(private http: HttpClient) {}

  setCurrentRequestId(id: number) {
    this.requestId.next(id);
  }

  getCurrentRequestId(): Observable<number | null> {
    return this.requestId.asObservable();
  }

  findById(id: number): Observable<Request> {
    return this.http
      .get<Request>(
        `${environment.protectUrl}${environment.requestEndpoint}/findById/${id}`
      )
      .pipe(catchError(this.handleError));
  }

  getAll(status: string): Observable<Request[]> {
    return this.http
      .get<Request[]>(
        `${environment.protectUrl}${environment.requestEndpoint}/getAllReclamosAdmin?estadoActual=${status}`
      )
      .pipe(catchError(this.handleError));
  }

  updateStatus(id: number, requestData: Request): Observable<Request> {
    return this.http
      .put<Request>(
        `${environment.protectUrl}${environment.requestEndpoint}/updateEstadoReclamo?idReclamo=${id}&estado=${requestData.estadoActual}`,
        requestData
      )
      .pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'Algo falló. Por favor intente nuevamente.';
    return throwError(() => new Error(errorMessage));
  }
}
