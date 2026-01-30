import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { API_URL } from '../app.config';
import { IProduct } from '../models/product.interface';

@Injectable({
  providedIn: 'root',
})
export class ProductService {

    private readonly http = inject(HttpClient);
    private readonly baseApiUrl = inject(API_URL)
  
    getAllProducts(){
      const url = `${this.baseApiUrl}/product/all`;
      return this.http.get<IProduct[]>(url);
    }
  
}
