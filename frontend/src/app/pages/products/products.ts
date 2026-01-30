import { Component, inject, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Store } from '@ngrx/store';
import { toSignal } from '@angular/core/rxjs-interop';
import { productFeatures } from '../../store/product/product.features';
import { productActions } from '../../store/product/product.actions';
import { JsonPipe } from '@angular/common';
import { Product } from '../../components/product/product';

@Component({
  selector: 'app-products',
  imports: [Product],
  templateUrl: './products.html',
  styleUrl: './products.scss',
})
export class Products implements OnInit {
  store = inject(Store);
  products = toSignal(this.store.select(productFeatures.selectProducts));
  error = toSignal(this.store.select(productFeatures.selectError));


  ngOnInit(): void {
    this.store.dispatch(productActions.loadProduct())
  }
}
