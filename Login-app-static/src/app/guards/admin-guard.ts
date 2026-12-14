import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth';
import { inject } from '@angular/core';

export const adminGuard: CanActivateFn = () => {
   const auth = inject(Auth);
  const router = inject(Router);

  const user = auth.getUser();
  if(user?.role === 'ADMIN'){
  return true;
  }
  return router.createUrlTree(['/dashboard'])
};
