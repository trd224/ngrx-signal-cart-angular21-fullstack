import { createActionGroup, emptyProps, props } from "@ngrx/store";
import { IProduct } from "../../models/product.interface";

export const productActions = createActionGroup({
    source: 'product',
    events: {
        loadProduct: emptyProps(),
        loadProductSuccess: props<{products: IProduct[]}>(),
        loadProductFailure: props<{error: any}>()
    }
})