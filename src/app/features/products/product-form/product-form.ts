import {
  Component,
  inject,
  OnInit
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  ActivatedRoute,
  Router,
  RouterLink
} from '@angular/router';

import { ToastrService } from 'ngx-toastr';

import { Products } from '../../../services/products';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [

    CommonModule,

    ReactiveFormsModule,

    RouterLink

  ],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})
export class ProductForm implements OnInit {

  private fb =
    inject(FormBuilder);

  private productService =
    inject(Products);

  private toastr =
    inject(ToastrService);

  private router =
    inject(Router);

  private route =
    inject(ActivatedRoute);

  isLoading = false;

  isEditMode = false;

  productId = '';

  // =========================
  // FORM
  // =========================
  productForm: FormGroup =
    this.fb.group({

      name: [
        '',
        Validators.required
      ],

      sku: [
        '',
        Validators.required
      ],

      description: [''],

      quantityOnHand: [
        0,
        Validators.required
      ],

      costPrice: [
        0,
        Validators.required
      ],

      sellingPrice: [
        0,
        Validators.required
      ],

      lowStockThreshold: [5]

    });

  // =========================
  // INIT
  // =========================
  ngOnInit(): void {

    this.productId =
      this.route.snapshot.params['id'];

    // Edit Mode
    if (this.productId) {

      this.isEditMode = true;

      this.getProductById();

    }

  }

  // =========================
  // GET PRODUCT BY ID
  // =========================
  getProductById() {

    this.productService
      .getProductById(this.productId)
      .subscribe({

        next: (response: any) => {

          this.productForm.patchValue({

            name:
              response.data.name,

            sku:
              response.data.sku,

            description:
              response.data.description,

            quantityOnHand:
              response.data.quantityOnHand,

            costPrice:
              response.data.costPrice,

            sellingPrice:
              response.data.sellingPrice,

            lowStockThreshold:
              response.data.lowStockThreshold

          });

        },

        error: (error) => {

          console.error(error);

          this.toastr.error(
            error?.error?.message ||
            'Failed to load product'
          );

        }

      });

  }

  // =========================
  // SUBMIT
  // =========================
  submit() {

    if (this.productForm.invalid) {

      this.productForm.markAllAsTouched();

      this.toastr.warning(
        'Please fill all required fields'
      );

      return;

    }

    this.isLoading = true;

    // =========================
    // UPDATE
    // =========================
    if (this.isEditMode) {

      this.productService
        .updateProduct(
          this.productId,
          this.productForm.value
        )
        .subscribe({

          next: (response: any) => {

            this.isLoading = false;

            this.toastr.success(
              response.message
            );

            this.router.navigate([
              '/products'
            ]);

          },

          error: (error) => {

            console.error(error);

            this.isLoading = false;

            this.toastr.error(
              error?.error?.message ||
              'Update failed'
            );

          }

        });

    }

    // =========================
    // CREATE
    // =========================
    else {

      this.productService
        .createProduct(
          this.productForm.value
        )
        .subscribe({

          next: (response: any) => {

            this.isLoading = false;

            this.toastr.success(
              response.message
            );

            this.router.navigate([
              '/products'
            ]);

          },

          error: (error) => {

            console.error(error);

            this.isLoading = false;

            this.toastr.error(
              error?.error?.message ||
              'Create product failed'
            );

          }

        });

    }

  }

}