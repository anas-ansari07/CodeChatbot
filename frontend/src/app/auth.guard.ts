import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);

  const loggedIn = localStorage.getItem('loggedIn') === 'true';

  console.log("Guard Running - loggedIn =", loggedIn);

  if (loggedIn) return true;

  router.navigate(['/login']);
  return false;
};
