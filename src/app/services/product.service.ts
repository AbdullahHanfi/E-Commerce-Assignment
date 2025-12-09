import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product.model';
import { environment } from '../../environments/environment';
@Injectable({ providedIn: 'root' })
export class ProductService {
  private baseUrl = `${environment.apiUrl}/api`;

  constructor(private http: HttpClient) {}

  getProducts(page: number = 1): Observable<Product[]> {
    return this.http.get<Product[]>(
      `${this.baseUrl}/products?pageSize=${page}`
    );
  }

  createProduct(productData: FormData): Observable<Product> {
    return this.http.post<Product>(`${this.baseUrl}/product`, productData);
  }
}
