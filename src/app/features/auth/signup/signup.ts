import {
  CommonModule
} from '@angular/common';

import {
  Component,
  inject
} from '@angular/core';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  Router,
  RouterLink
} from '@angular/router';

import { ToastrService } from 'ngx-toastr';

import { Auth } from '../../../services/auth';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [

    CommonModule,

    ReactiveFormsModule,

    RouterLink

  ],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {

  private fb = inject(FormBuilder);

  private authService = inject(Auth);

  private router = inject(Router);

  private toastr = inject(ToastrService);

  isLoading = false;

  signupForm: FormGroup = this.fb.group({

    organizationName: [
      '',
      Validators.required
    ],

    fullName: [
      '',
      Validators.required
    ],

    email: [
      '',
      [
        Validators.required,
        Validators.email
      ]
    ],

    password: [
      '',
      [
        Validators.required,
        Validators.minLength(6)
      ]
    ],

    confirmPassword: [
      '',
      Validators.required
    ]

  });

  // =========================
  // REGISTER
  // =========================
  register() {

    if (this.signupForm.invalid) {

      this.signupForm.markAllAsTouched();

      this.toastr.warning(
        'Please fill all required fields'
      );

      return;

    }

    const formValue =
      this.signupForm.value;

    // Password Match
    if (
      formValue.password !==
      formValue.confirmPassword
    ) {

      this.toastr.error(
        'Passwords do not match'
      );

      return;

    }

    // Payload
    const payload = {

      organizationName:
        formValue.organizationName,

      fullName:
        formValue.fullName,

      email:
        formValue.email,

      password:
        formValue.password

    };

    this.isLoading = true;

    this.authService
      .register(payload)
      .subscribe({

        next: (response: any) => {

          this.isLoading = false;

          this.toastr.success(
            response.message
          );

          this.router.navigate([
            '/login'
          ]);

        },

        error: (error) => {

          console.error(error);

          this.isLoading = false;

          this.toastr.error(
            error?.error?.message ||
            'Registration failed'
          );

        }

      });

  }

}