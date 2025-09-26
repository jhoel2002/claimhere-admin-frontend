import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { LoginService } from '../services/login.service';


export const noLoginGuard  = () => {
  const router = inject(Router);
  const loginService = inject(LoginService);
  if (loginService.isTokenValid()) {
    router.navigate(['/admin']);
    return false;
  }
  return true;
};
