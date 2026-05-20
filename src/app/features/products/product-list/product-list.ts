import {
  CommonModule
} from '@angular/common';

import {
  Component,
  inject,
  OnInit
} from '@angular/core';
import {
  ChangeDetectorRef
} from '@angular/core';
import {
  RouterLink
} from '@angular/router';

import { ToastrService } from 'ngx-toastr';

import { Products } from '../../../services/products';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [

    CommonModule,

    RouterLink

  ],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit {
  private cdr =
    inject(ChangeDetectorRef);
  private productService =
    inject(Products);

  private toastr =
    inject(ToastrService);

  products: any = [];

  isLoading = false;

  // =========================
  // INIT
  // =========================
  ngOnInit(): void {

    this.getProducts();

  }

  // =========================
  // GET PRODUCTS
  // =========================
  getProducts() {

    this.isLoading = true;

    this.productService
      .getProducts()
      .subscribe({

        next: (response: any) => {

          console.log('API RESPONSE =>', response);

          this.products = response.data;

          console.log('PRODUCTS =>', this.products);

          this.isLoading = false;
          this.cdr.detectChanges();

        },

        error: (error) => {

          console.error('API ERROR =>', error);

          this.isLoading = false;

          this.toastr.error(
            error?.error?.message ||
            'Failed to load products'
          );

        }

      });

  }
  // =========================
  // DELETE PRODUCT
  // =========================
  deleteProduct(id: string) {

    const confirmDelete =
      confirm(
        'Are you sure you want to delete this product?'
      );

    if (!confirmDelete) {
      return;
    }

    this.productService
      .deleteProduct(id)
      .subscribe({

        next: (response: any) => {

          this.toastr.success(
            response.message
          );

          // Reload Products
          this.getProducts();

        },

        error: (error) => {

          console.error(error);

          this.toastr.error(
            error?.error?.message ||
            'Delete failed'
          );

        }

      });

  }

}