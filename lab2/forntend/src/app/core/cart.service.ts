import { Injectable } from '@angular/core';
import { Product, Cart, CartItem } from './models';

@Injectable({ providedIn: 'root' })
export class CartService {
  private activeCart = new Cart();

  addToCart(product: Product) {
    const existingItem = this.activeCart.cartItems.find((item) => item.product.id === product.id);
    if (existingItem) {
      existingItem.quantity++;
    } else {
      this.activeCart.cartItems.push(new CartItem(product, 1));
    }
  }

  getCart(): Cart {
    return this.activeCart;
  }
}
