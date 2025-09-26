import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule, routes } from './app-routing.module';
import { AppComponent } from './app.component';
import { CommonsModule } from './commons/commons.module';
import { ClientModule } from './client/client.module';
import { CompanyModule } from './company/company.module';
import { RequestModule } from './request/request.module';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { NgxSpinnerModule } from 'ngx-spinner';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { InterceptorService } from './commons/services/interceptor.service';
import { SectorModule } from './sector/sector.module';
import { EmpleadosModule } from './empleados/empleados.module';
import { PerfilComponent } from './perfil/perfil.component';

@NgModule({
  declarations: [			AppComponent,
      PerfilComponent
   ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ClientModule,
    CompanyModule,
    RequestModule,
    CommonsModule,
    ReactiveFormsModule,
    RouterModule,
    HttpClientModule,
    NgxSpinnerModule,
    BrowserAnimationsModule,
    SectorModule,
    EmpleadosModule,
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: InterceptorService, multi: true },

  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
