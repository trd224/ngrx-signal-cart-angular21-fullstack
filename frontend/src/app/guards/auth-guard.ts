import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CanActivateChildFn, CanActivateFn, CanMatchFn, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { combineLatest, filter, map, take } from 'rxjs';
import { authFeatures } from '../store/auth/auth.features';
// import { authFeatures } from './auth.reducer';

export const authGuard: CanActivateFn  = () => {
  const store = inject(Store);
  const router = inject(Router);
  const platformId = inject(PLATFORM_ID);

  // ✅ SSR: NEVER block navigation
  if (!isPlatformBrowser(platformId)) {
    return true;
  }

  return store.select(authFeatures.selectIsAuthenticated).pipe(
      // filter(state => state.isInitialized), // ⏳ WAIT
      take(1),
      map(isAuthenticated => isAuthenticated ? true : router.createUrlTree(['/login']))
  );

  // return combineLatest([
  //   store.select(authFeatures.selectIsInitialized),
  //   store.select(authFeatures.selectIsAuthenticated),
  // ]).pipe(
  //   filter(([isInitialized]) => isInitialized),
  //   take(1),
  //   map(([, isAuthenticated]) =>
  //     isAuthenticated ? true : router.createUrlTree(['/login'])
  //   )
  // );

};
