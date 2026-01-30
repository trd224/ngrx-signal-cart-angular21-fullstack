import { createFeature, createReducer, on } from "@ngrx/store";
import { productActions } from "./product.actions";
import { IProduct } from "../../models/product.interface";

export interface ProductState {
    products: IProduct[] | null,
    error: any | null,
    isLoading: boolean
}

export const initialProductState: ProductState = {
    products: null,
    error: null,
    isLoading: false
}

export const productFeatures = createFeature({
    name: 'product',
    reducer: createReducer(
        initialProductState,
        on(productActions.loadProduct, state => ({
            ...state,
            isLoading: true
        })),
        on(productActions.loadProductSuccess, (state, {products}) => ({
            ...state,
            products: products
        })),
        on(productActions.loadProductFailure, (state, {error}) =>({
            ...state,
            error: error
        }))
    )
})