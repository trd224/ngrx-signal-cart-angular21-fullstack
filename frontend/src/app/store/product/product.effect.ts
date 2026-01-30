import { inject } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { productActions } from "./product.actions";
import { catchError, map, of, switchMap } from "rxjs";
import { ProductService } from "../../services/product.service";
import { IProduct } from "../../models/product.interface";

export const productEffect = createEffect((
    action$ = inject(Actions),
    productService = inject(ProductService)
) => {
    return action$.pipe(
        ofType(productActions.loadProduct),
        switchMap(() => {
            return productService.getAllProducts().pipe(
                map((products: IProduct[]) => {
                    return productActions.loadProductSuccess({products})
                }),
                catchError(error => {
                    return of(productActions.loadProductFailure({error}))
                })
            )
        })
    )
},{
    functional: true
})

