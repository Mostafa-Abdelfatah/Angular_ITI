import { Injectable } from '@angular/core';
import { Product } from './models';

@Injectable({ providedIn: 'root' })
export class ProductService {
  getProducts(): Product[] {
    return [
      { id: 1, name: 'Mechanical Keyboard', price: 120, description: 'Tactile blue switches' },
      { id: 2, name: 'Wireless Mouse', price: 50, description: 'Ergonomic design' },
      { id: 3, name: 'Curved Monitor', price: 300, description: '27-inch 4K IPS' },
    ];
  }
}
