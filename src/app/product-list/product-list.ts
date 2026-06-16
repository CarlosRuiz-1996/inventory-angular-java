import { EditProduct } from './../edit-product/edit-product';
import { Component, inject } from '@angular/core';
import { Product } from '../product';
import { ProductService } from '../product-service';
import { ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-product-list',
  imports: [],
  templateUrl: './product-list.html',
})
export class ProductList {
  products!: Product[];

  private productService = inject(ProductService);
  private cdr = inject(ChangeDetectorRef);
  private router = inject(Router);
  ngOnInit(){
   this.getProducts();
  }

  getProducts(): void{
    this.productService.getProducts().subscribe((products) => {
      this.products = products;
      this.cdr.detectChanges();
    }, (error) => {
      console.error('Error fetching products:', error);
    });
  }

  editProduct(id: number):void{
    this.router.navigate(['edit-product', id]);
  }

  deleteProduct(id:number): void{
    this.productService.deleteProduct(id).subscribe({
      next: () => {
        this.getProducts();
      },
      error: (error) => {
        console.error('Error deleting product:', error);
      }
    });
  }

}
