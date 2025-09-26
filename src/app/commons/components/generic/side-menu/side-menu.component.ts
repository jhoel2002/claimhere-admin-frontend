import { Component, Input, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthResponse } from 'src/app/commons/models/auth-response.model';
import { LoginService } from 'src/app/commons/services/login.service';  // Ajusta la ruta correctamente


@Component({
  selector: 'app-side-menu',
  templateUrl: './side-menu.component.html',
  styleUrls: ['./side-menu.component.scss'],
})
export class SideMenuComponent implements OnInit{
  rolesUsuario?: String[];
  constructor(public loginService: LoginService) {

  }
  ngOnInit(): void {
    const usuarioStr = localStorage.getItem('user');
    const usuario = usuarioStr ? JSON.parse(usuarioStr) : null;
    this.rolesUsuario = usuario.roles;
  }

  @Input() isCollapsed = false;
  router = inject(Router);

  onClickLogout():void{
    this.loginService.logout();
    this.router.navigate(['/login']);
  }
}
