import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from './models';
import { Observable } from 'rxjs'; // Make sure to import Observable

@Injectable({ providedIn: 'root' })
export class ProductService {
  private apiUrl = 'http://localhost:8080/api/products';

  public productsSignal = signal<Product[]>([]);

  constructor(private http: HttpClient) {}

  loadProducts() {
    this.http.get<Product[]>(this.apiUrl).subscribe({
      next: (data) => this.productsSignal.set(data),
      error: (err) => console.error('Backend connection failed!', err),
    });
  }

  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }

  addProduct(product: Product): Observable<Product> {
    return this.http.post<Product>(this.apiUrl, product);
  }

  updateProduct(id: number, product: Product): Observable<Product> {
    return this.http.put<Product>(`${this.apiUrl}/${id}`, product);
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
