import { createFeature, createReducer, on } from "@ngrx/store";
import  {registerActions} from '../register/register.actions';
import { IUser } from "../../models/user.interface";

export interface RegisterState {
    //user: IUser | null,
    error: string | null,
    isLoading: boolean,
}

export const initialRegisterState: RegisterState = {
    //user: null,
    error: null,
    isLoading: false,
}

export const registerFeatures = createFeature({
    name: 'register',
    reducer: createReducer(
        initialRegisterState,
        on(registerActions.register, (state) => ({
            ...state,
            isLoading: true
        })),
        on(registerActions.registerSuccess, (state) => ({
            ...state,
            isLoading: false
        })),
        on(registerActions.registerFailure, (state, {error}) => ({
            ...state,
            error: error,
            isLoading: false
        }))
    )
})