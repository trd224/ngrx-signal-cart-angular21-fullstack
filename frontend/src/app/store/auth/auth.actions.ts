import { createActionGroup, emptyProps, props } from "@ngrx/store";

export const authActions = createActionGroup({
    source: 'Auth',
    events: {
        init: emptyProps(),
        login: props<{email:string, password: string}>(),
        loginSuccess: props<{token: string, emailId: string | null}>(),
        loginFailure: props<{error: string}>(),
        
        logout: emptyProps(),
        logoutSuccess: emptyProps()
    }
})