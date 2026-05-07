import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { MockAuthService } from '../services/mock-auth.service';

export const loginRedirectGuard: CanActivateFn = () => {
  const authService = inject(MockAuthService);
  const router = inject(Router);

  return authService.isAuthenticated() ? router.createUrlTree(['/databases']) : true;
};
