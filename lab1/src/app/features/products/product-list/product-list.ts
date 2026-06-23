import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { ProductItemComponent } from '../product-item/product-item';
import { ProductService } from '../../../core/product.service';
import { Product } from '../../../core/models';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [ProductItemComponent],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  @Output() productAdded = new EventEmitter<Product>();

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.products = this.productService.getProducts();
  }

  handleChildAdd(product: Product) {
    this.productAdded.emit(product);
  }
}

// proioduct item , input item as a parameter
// naming convetional bem blllock eleemmt modifier
// style should be seprrated not inline use one unit
// use pipes not currency
// model for the cart also I can claulate the sum init like a varaible
// also I need to do a product service for each entity there will ba a service for it
// also use the features/component
// using naming conventials
