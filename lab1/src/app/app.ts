import { Component, OnInit } from '@angular/core';
import { ProductListComponent } from './features/products/product-list/product-list';
import { CartComponent } from './features/cart/cart';
import { CartService } from './core/cart.service';
import { Product, Cart } from './core/models';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProductListComponent, CartComponent],
  templateUrl: './app.html',
})
export class AppComponent implements OnInit {
  activeCart!: Cart;

  constructor(private cartService: CartService) {}

  ngOnInit() {
    this.activeCart = this.cartService.getCart();
  }

  handleProductAdded(product: Product) {
    this.cartService.addToCart(product);
    this.activeCart = Object.assign(new Cart(), this.cartService.getCart());
  }
}
