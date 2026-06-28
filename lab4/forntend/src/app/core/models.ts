export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
}

export class CartItem {
  constructor(
    public product: Product,
    public quantity: number = 1,
  ) {}

  get itemTotal(): number {
    return this.product.price * this.quantity;
  }
}

export class Cart {
  cartItems: CartItem[] = [];
  get totalMoney(): number {
    return this.cartItems.reduce((sum, item) => sum + item.itemTotal, 0);
  }
  get totalAfterDiscount(): number {
    return this.totalMoney * 0.9;
  }
}
