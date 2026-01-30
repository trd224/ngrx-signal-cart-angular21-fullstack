import { inject } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { registerActions } from "./register.actions";
import { catchError, map, of, switchMap } from "rxjs";
import { RegisterService } from "../../services/register.service";
import { Router } from "@angular/router";

export const registerEffect = createEffect(
    (
        action$ = inject(Actions),
        registerService = inject(RegisterService),
        router = inject(Router),
    ) => {
        return action$.pipe(
            ofType(registerActions.register),
            switchMap((registerRequest) => {
                return registerService.register(registerRequest).pipe(
                    map(() => {
                        router.navigate(['/login']);
                        return registerActions.registerSuccess();
                    }),
                    catchError((error) => {
                         const message = error?.error?.message ||  error.message || 'Register failed';
                        return of(registerActions.registerFailure({error: message}))
                    })
                )
            })
        )
    },
    {
        functional: true,
    }
)