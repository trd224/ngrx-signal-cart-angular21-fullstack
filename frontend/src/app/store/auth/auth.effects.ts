import { inject, PLATFORM_ID } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { authActions } from './auth.actions';
import { catchError, map, of, switchMap, tap } from 'rxjs';
import { AuthService } from '../../services/auth.service';
import { StorageService } from '../../services/storage.service';
import { Router } from '@angular/router';

export const loginEffect = createEffect((
    actions$ = inject(Actions),
    authService = inject(AuthService),
    storage = inject(StorageService),
    router = inject(Router),
) => {
    return actions$.pipe(
        ofType(authActions.login),
        switchMap((loginRequest) => {
            return authService.login(loginRequest).pipe(
                map(response => {
                    router.navigate(['/products']);
                    storage.setItem('ngrxstore_token', JSON.stringify(response));
                    return authActions.loginSuccess({token: response.token, emailId: response.email})
                }),
                catchError((error) => {
                    const message = error?.error?.message ||  error.message || 'Login failed';
                    return of(authActions.loginFailure({error: message}))
                })
            )
        })
       
    )
},{
    functional: true,
})


export const loadTokenFromLocalStorageEffect = createEffect(
  (
    actions$ = inject(Actions),
    storage = inject(StorageService)
  ) => {
    return actions$.pipe(
      ofType(authActions.init),
      map(() => {
        const user = JSON.parse(storage.getItem('ngrxstore_token'));

        if (user && user.token) {
          return authActions.loginSuccess({ token: user.token, emailId: user.email });
        }

        return authActions.logoutSuccess();
      })
    );
  },
  { functional: true }
);




