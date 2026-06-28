import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router'; // Add Router
import { Product } from '../../../core/models';
import { ProductService } from '../../../core/product.service'; // Add Service
import { CurrencyPipe, NgClass, NgStyle } from '@angular/common';
import { CustomIfDirective } from '../../../shared/custom-if.directive';
import { DiscountPipe } from '../../../shared/discount.pipe';

@Component({
  selector: 'app-product-details',
  standalone: true,

  templateUrl: './product-details.html',
})
export class ProductDetailsComponent implements OnInit {
  product!: Product;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
  ) {}

  ngOnInit() {
    this.route.data.subscribe((data) => {
      this.product = data['productData'];
    });
  }


  onDelete() {
    if (confirm(`Are you sure you want to delete ${this.product.name}?`)) {
      this.productService.deleteProduct(this.product.id).subscribe(() => {
        // Once deleted in Java, go back to the main list
        this.router.navigate(['/products']);
      });
    }
  }
}
