import { Component, OnInit } from '@angular/core';
import { ProductModel } from '../../product-model';
import { ProductService } from '../../product-service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-detail',
  standalone: false,
  templateUrl: './detail.html',
  styleUrl: './detail.css',
})
export class Detail implements OnInit {
  product: ProductModel | any;
  id: number | any;

  constructor(
    private productService: ProductService, 
    private activedRoute: ActivatedRoute, 
    private router: Router) {}

  ngOnInit(): void {
    this.id = this.activedRoute.snapshot.params['id'];

    let product = this.productService.getProducts();
    this.product = product.find((p) => p.productID == this.id);
  }

  onBack():void {
    this.router.navigate(['product']);
  }
}
