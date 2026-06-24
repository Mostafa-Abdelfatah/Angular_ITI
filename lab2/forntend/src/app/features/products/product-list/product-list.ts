import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { ProductItemComponent } from '../product-item/product-item';
import { ProductService } from '../../../core/product.service';
import { Product } from '../../../core/models';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [ProductItemComponent],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductListComponent implements OnInit {
  @Output() productAdded = new EventEmitter<Product>();

  // Make the service 'public' so the HTML file can read the signal directly
  constructor(public productService: ProductService) {}

  ngOnInit() {
    // When the component initializes, tell the service to call Spring Boot
    this.productService.loadProducts();
  }

  handleChildAdd(product: Product) {
    this.productAdded.emit(product);
  }
}
