import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmptyComponent } from './components/generic/empty/empty.component';
import { LayoutComponent } from './components/generic/layout/layout.component';
import { SideMenuComponent } from './components/generic/side-menu/side-menu.component';
import { TopBarComponent } from './components/generic/top-bar/top-bar.component';
import { RouterModule } from '@angular/router';
import { DataTableComponent } from './components/data-table/data-table.component';
import { InterceptorService } from './utils/interceptor.service';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { PasswordStrengthMeterComponent } from './components/password-strength-meter/password-strength-meter.component';


const COMPONENTS = [
  EmptyComponent,
  LayoutComponent,
  SideMenuComponent,
  TopBarComponent,
  DataTableComponent,
  PasswordStrengthMeterComponent
]  

@NgModule({
  declarations: [...COMPONENTS],
  imports: [CommonModule, RouterModule],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: InterceptorService, multi: true },

  ],
  exports: [...COMPONENTS],
})
export class CommonsModule {}
