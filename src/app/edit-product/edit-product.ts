import { Component, inject, OnInit } from '@angular/core';
import { Product } from '../product';
import { ProductService } from '../product-service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-edit-product',
  imports: [FormsModule],
  templateUrl: './edit-product.html',
})
export class EditProduct {

  product: Product = new Product();
  id!: number;

  private productService = inject(ProductService);
  private ruta = inject(ActivatedRoute);
  private cdr = inject(ChangeDetectorRef);
  private router = inject(Router);
  ngOnInit(){
    this.id= this.ruta.snapshot.params['id'];//recupera el id de la url(ruta)
    this.productService.getProductById(this.id).subscribe({
      next: (data) => {this.product = data; this.cdr.detectChanges();} ,
      error: (error: any) => console.log(error)
    });
  }

  onSubmit(): void{
    this.saveProduct();
  }

  saveProduct(): void {
    console.log('entra: '+this.id);
    this.productService.updateProduct(this.id, this.product).subscribe({
      next: (data) => this.goToProductList(),
      error: (error: any) => console.log(error)
    });
  }

  goToProductList(){
    this.router.navigate(['/products']);
  }

}
