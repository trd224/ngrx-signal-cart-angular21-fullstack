import { createFeature, createReducer, createSelector, on } from "@ngrx/store";
import { authActions } from "./auth.actions";

export interface AuthState {

    token: string | null,
    emailId: string | null
    error: string | null,
    isLoading: boolean,  // for login/logout actions
    isInitialized: boolean; // true after token is loaded from localStorage
} 


export const initialAuthState: AuthState = {
    token: null,
    emailId: null,
    error: null,
    isLoading: false,
    isInitialized: false,
}


export const authFeatures = createFeature({
    name: 'auth',
    reducer: createReducer(
        initialAuthState,
        on(authActions.init, (state) => ({
            ...state,
            isInitialized: true
        })),
        
        on(authActions.login, (state) => ({
            ...state,
            isLoading: true,
        })),

        on(authActions.loginSuccess, (state, { token, emailId }) => ({
            ...state,
            token,
            emailId,
            isLoading: false,
        })),

        on(authActions.loginFailure, (state, { error }) => ({
            ...state,
            error,
            isLoading: false,
        })),

        on(authActions.logout, (state) => ({
            ...state,
            isLoading: true
        })),

        on(authActions.logoutSuccess, (state) => ({
            ...state,
            token: null,
            isLoading: false,
        })),

    ),
    extraSelectors: ({ selectToken, selectAuthState  }) => ({
      selectIsAuthenticated: createSelector(selectToken, token => !!token),
      //selectIsInitialized: createSelector(selectAuthState, state => state.isInitialized)
    }),
})

