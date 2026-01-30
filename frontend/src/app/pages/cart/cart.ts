import { Component, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { authActions } from '../../store/auth/auth.actions';

@Component({
  selector: 'app-cart',
  imports: [],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
})
export class Cart {
  //store = inject(Store);
  // this.store.dispatch(authActions.init());

constructor(){
  
}

}
