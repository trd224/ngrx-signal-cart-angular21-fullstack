import { minLength, required, schema, validate } from "@angular/forms/signals"

export type LoginModel =  {
    email: string,
    password: string
   
} 

export const loginSchema = schema<LoginModel>((rootPath) => {
 
    required(rootPath.email, {message: 'Email is required'});
    required(rootPath.password, {message: 'Password is required'});
    minLength(rootPath.password, 6, {message: 'Password must be at least 6 characters long'});
   
  })
