import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { LoginService } from '../services/login.service';

export const loginGuard = () => {
  const router = inject(Router);
  const loginService = inject(LoginService);
  const tiempoDeInactividad = 1440;

  if (loginService.isTokenValid()) {
    setTimeout(() => {
      location.reload();
    }, tiempoDeInactividad * 1000);
    return true;
  } else {
    loginService.logout();
    router.navigate(['/login']);
    return false;
  }
};