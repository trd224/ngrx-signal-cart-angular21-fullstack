import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { authFeatures } from '../../store/auth/auth.features';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  store = inject(Store);
  emailId = toSignal(this.store.select(authFeatures.selectEmailId))

  constructor(){
    
    // this.store.select(authFeatures.selectEmailId).subscribe(state => {
    //     console.log("ggg---", JSON.stringify(state));
    //   });
  }
}
