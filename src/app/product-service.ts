import { AddProduct } from './add-product/add-product';
import { Injectable,inject  } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from './product';

@Injectable({
  providedIn: 'root',
})
export class ProductService {

  private url = "http://localhost:8080/inventario-app/products";
  private http = inject(HttpClient);

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.url);
  }


  addProduct(product : Product): Observable<Object> {
    return this.http.post<Product>(this.url, product);
  }

  getProductById(id: number){
    return this.http.get<Product>(`${this.url}/${id}`);
  }

  updateProduct(id: number, product: Product): Observable<Object> {
    return this.http.put(`${this.url}/${id}`, product);
  }

  deleteProduct(id: number): Observable<Object> {
    return this.http.delete(`${this.url}/${id}`);
  }
}
