import { Component, input } from '@angular/core';
import { IProduct } from '../../models/product.interface';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-product',
  imports: [DecimalPipe],
  templateUrl: './product.html',
  styleUrl: './product.scss',
})
export class Product {

  product = input.required<IProduct>();

}
