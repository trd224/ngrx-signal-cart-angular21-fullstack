import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { form, minLength, required, FormField} from '@angular/forms/signals';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { authActions } from '../../store/auth/auth.actions';
import { loginSchema } from './login-schema';
import { toSignal } from '@angular/core/rxjs-interop';
import { authFeatures } from '../../store/auth/auth.features';

@Component({
  selector: 'app-login',
  imports: [RouterLink, FormField, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {

  submitted = signal(false);

  loginModel = signal({
    email: '',
    password: ''
  })

  loginForm = form(this.loginModel, loginSchema);
  private readonly store = inject(Store);
  protected readonly isLoading = toSignal(this.store.select(authFeatures.selectIsLoading));
  

  onSubmit(event: Event){
    event.preventDefault();
    this.submitted.set(true)
    if(this.loginForm().valid()){
      this.store.dispatch(authActions.login(this.loginForm().value()));
    }
  }

}
