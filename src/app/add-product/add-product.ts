import { Component,inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product } from '../product';
import { ProductService } from '../product-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-product',
  imports: [FormsModule],
  templateUrl: './add-product.html',
})
export class AddProduct {
  product: Product = new Product();
  private productService = inject(ProductService);
  private router = inject(Router);

  onSubmit(){
    this.saveProduct();
  }

  saveProduct(): void {
    this.productService.addProduct(this.product).subscribe((response) => {
      this.goToProductList();
    }, (error) => {
      console.error('Error adding product:', error);
    });
  }

  goToProductList(){
    this.router.navigate(['/products']);
  }
}
