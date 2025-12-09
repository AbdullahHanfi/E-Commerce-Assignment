import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  loading = false;
  currentPage = 1;
  showCreateForm = false;
  selectedFile: File | null = null;
  newProduct: any = {};
  private apiUrl = environment.apiUrl;
  errors: any[] = [];

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.loading = true;
    this.productService.getProducts(this.currentPage).subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
      },
      error: () => (this.loading = false),
    });
  }

  loadPage(page: number) {
    if (page < 1) return;
    this.currentPage = page;
    this.loadProducts();
  }

  onFileChange(event: any) {
    this.selectedFile = event.target.files[0];
  }

  getFullImagePath(product: any): string {
    return product.imagePath
      ? `${this.apiUrl}/${product.imagePath}`
      : 'https://via.placeholder.com/150';
  }
  createProduct() {
    const formData = new FormData();
    formData.append('ProductCode', this.newProduct.productCode || '');
    formData.append('Name', this.newProduct.name || '');
    if (this.selectedFile) {
      formData.append('Image', this.selectedFile);
    }
    formData.append('Price', this.newProduct.price || '0');
    formData.append('Quantity', this.newProduct.quantity || '0');
    formData.append('DiscountRate', this.newProduct.discountRate || '0');
    formData.append('Category', this.newProduct.category || '');

    this.productService.createProduct(formData).subscribe({
      next: (product) => {
        this.showCreateForm = false;
        this.newProduct = {};
        this.selectedFile = null;
        this.loadProducts(); // Reload products
      },
      error: (err) => {
        if (err.status === 400) {
          this.errors = Object.keys(err.error.errors).map((key) => ({
            field: key,
            messages: err.error.errors[key].join(','),
          }));
        } else {
          this.errors = [
            { field: 'General', messages: ['An unexpected error occurred.'] },
          ];
        }
        alert(
          this.errors.map((e: any) => `${e.field}: ${e.messages}`).join('\n')
        );
      },
    });
  }
}
