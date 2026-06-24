import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from './models';

@Injectable({ providedIn: 'root' })
export class ProductService {
  // The URL to your Spring Boot Controller
  private apiUrl = 'http://localhost:8080/api/products';

  // A Signal is a reactive container for your data
  public productsSignal = signal<Product[]>([]);

  // Inject the HttpClient
  constructor(private http: HttpClient) {}

  // Fetch from Java and place the result into the Signal
  loadProducts() {
    this.http.get<Product[]>(this.apiUrl).subscribe({
      next: (data) => {
        this.productsSignal.set(data); // Updates the signal with the DB data
      },
      error: (err) => console.error('Backend connection failed!', err)
    });
  }
}
