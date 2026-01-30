import { createActionGroup, emptyProps, props } from "@ngrx/store";
import { IUser } from "../../models/user.interface";

export const registerActions = createActionGroup({
    source: 'register',
    events: {
        register: props<IUser>(),
        registerSuccess: emptyProps(),
        registerFailure: props<{error:string}>()
    }
})