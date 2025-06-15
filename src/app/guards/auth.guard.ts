// src/app/guards/auth.guard.ts
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const AuthGuard: CanActivateFn = () => {
  const router = inject(Router);
  var isLoggedIn;

  if (typeof window !== 'undefined' && window.localStorage){
    isLoggedIn = localStorage.getItem('username'); // simulamos sesión
  }
  
  

  if (!isLoggedIn) {
    router.navigate(['/login']);
    return false;
  }
  return true;
};
