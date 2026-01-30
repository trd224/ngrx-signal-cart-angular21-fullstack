import { Component, inject, signal } from '@angular/core';
import { form, FormField, minLength, required, validate } from '@angular/forms/signals';
import { RouterLink } from '@angular/router';
import { registerSchema } from './register-schema';
import { FormsModule } from '@angular/forms';
import { FormErrors } from '../../components/form-errors/form-errors';
import { Store } from '@ngrx/store';
import { registerActions } from '../../store/register/register.actions';
import { registerFeatures } from '../../store/register/register.features';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-register',
  imports: [RouterLink, FormField, FormsModule, FormErrors],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {

  submitted = signal(false);

  registerModel = signal({
    name: '',
    mobile: '',
    email: '',
    password: '',
    confirmPassword: ''
  })

  registerForm = form(this.registerModel, registerSchema )

  private readonly store = inject(Store);
  protected readonly isLoading = toSignal(this.store.select(registerFeatures.selectIsLoading));
  

  onSubmit(event: Event){
    event.preventDefault();
    this.submitted.set(true);

    if(this.registerForm().valid()){
      const {confirmPassword, ...rest} = this.registerForm().value();
      const payload = {...rest};
      this.store.dispatch(registerActions.register(payload))
    }
    
  }
}
