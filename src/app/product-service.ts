import { Injectable } from '@angular/core';
import { ProductModel } from './product-model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  public getProducts() {
    let products: ProductModel[];

    products = [
      new ProductModel(1,'iPhone 17',900),
      new ProductModel(2,'Samsung S26',950),
      new ProductModel(3,'Pixel 10 Pro',1000)
    ]

    return products;
  } 
}
