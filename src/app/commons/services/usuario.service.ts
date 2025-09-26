import { Injectable } from '@angular/core';
import { AuthData } from '../models/auth-data.model';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, throwError, BehaviorSubject, tap, map } from 'rxjs';
import { AuthResponse } from '../models/auth-response.model';
import { environment } from '../environments/environment';
import { DataUsuario } from '../models/data-usuario.model';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

    constructor(private http: HttpClient){
    }

    getAll(): Observable<DataUsuario[]> {
        return this.http.get<DataUsuario[]>(
            `${environment.protectUrl}${environment.usuarioEndpoint}/getAllUsuarios`
          )
          .pipe(catchError(this.handleError));
    }

    register(credentials: DataUsuario): Observable<any> {
        return this.http.post<any>(`${environment.protectUrl}${environment.usuarioEndpoint}/registerAdmin`, credentials)
        .pipe(catchError(this.handleError));
    }

    updateUsuario(usuarioData: DataUsuario): Observable<any>{
      return this.http
        .put<any>(
          `${environment.protectUrl}${environment.usuarioEndpoint}/updateUsuario`,usuarioData)
        .pipe(catchError(this.handleError));
    }

    updatePerfil(usuarioData: DataUsuario): Observable<any>{
      return this.http
        .put<any>(
          `${environment.protectUrl}${environment.usuarioEndpoint}/updatePerfil`,usuarioData)
        .pipe(catchError(this.handleError));
    }
  
    delete(companyId: number, rol: string): Observable<any> {
      return this.http
        .delete(
          `${environment.protectUrl}${environment.usuarioEndpoint}/deleteUsuario?idUsuario=${companyId}&rol=${rol}`
        )
        .pipe(catchError(this.handleError));
    }

    findByCorreoUsuario(): Observable<DataUsuario> {
      return this.http
        .get<DataUsuario>(
          `${environment.protectUrl}${environment.usuarioEndpoint}/findUsuarioByCorreo`
        )
        .pipe(catchError(this.handleError));
    }
      
    private handleError(error:HttpErrorResponse){
      let errorMessage = 'Algo falló. Por favor intente nuevamente.';
      if (error.status === 403) {
        errorMessage ='Contraseña actual incorrecta';
      }
      if (error.status === 409) {
        errorMessage ='El correo ya está registrado en el sistema.';
      }
      if (error.status === 422) {
        errorMessage ='El correo o documento ya está registrado. Si ya es cliente y desea asignarlo como empleado o administrador, actualice su rol en la seccion Clientes';
      }
      return throwError(() => errorMessage);
    }

}