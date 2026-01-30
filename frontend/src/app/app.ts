import { Component, Inject, inject, PLATFORM_ID, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { authActions } from './store/auth/auth.actions';
import { authFeatures } from './store/auth/auth.features';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  store = inject(Store);
  protected readonly title = signal('ngrx-cart-angular21');

  constructor(@Inject(PLATFORM_ID) platformId: Object){
    if (isPlatformBrowser(platformId)) {
      this.store.dispatch(authActions.init());
      
      this.store.select(authFeatures.selectAuthState).subscribe(state => {
        console.log("ggg", JSON.stringify(state, null, 2));
      });
     }
  }
}
