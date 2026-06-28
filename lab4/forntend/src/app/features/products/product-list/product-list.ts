import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../../core/product.service';
import { HighlightDirective } from '../../../shared/highlight.directive';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-product-list',
  standalone: true,
  // Make sure all these imports are here so the HTML knows what to use
  imports: [RouterLink, HighlightDirective, CurrencyPipe],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductListComponent implements OnInit {
  constructor(public productService: ProductService) {}

  ngOnInit() {

    this.productService.loadProducts();
  }


  onDelete(id: number, name: string) {
    if (confirm(`Are you sure you want to delete ${name}?`)) {
      this.productService.deleteProduct(id).subscribe(() => {

        this.productService.loadProducts();
      });
    }
  }
}
