import { Component, OnInit } from '@angular/core';
import { ProductModel } from '../product-model';
import { ProductService } from '../product-service';

@Component({
  selector: 'app-product',
  standalone: false,
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product implements OnInit{
  products!: ProductModel[];

  constructor(private productsService: ProductService) {}

  ngOnInit(): void {
    this.products = this.productsService.getProducts();
  }
}
