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
  selector: 'app-login',
  standalone: true,
  imports: [

    CommonModule,

    ReactiveFormsModule,

    RouterLink

  ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  private fb = inject(FormBuilder);

  private authService = inject(Auth);

  private router = inject(Router);

  private toastr = inject(ToastrService);

  isLoading = false;

  loginForm: FormGroup = this.fb.group({

    email: [
      '',
      [
        Validators.required,
        Validators.email
      ]
    ],

    password: [
      '',
      Validators.required
    ]

  });

  // =========================
  // LOGIN
  // =========================
  login() {

    if (this.loginForm.invalid) {

      this.loginForm.markAllAsTouched();

      this.toastr.warning(
        'Please enter email and password'
      );

      return;

    }

    this.isLoading = true;

    this.authService
      .login(this.loginForm.value)
      .subscribe({

        next: (response: any) => {

          // Save Token
          this.authService.saveToken(
            response.token
          );

          // Get Profile
          this.authService
            .getProfile()
            .subscribe({

              next: (profileResponse: any) => {

                // Save User
                this.authService.saveUser(
                  profileResponse.data
                );

                this.toastr.success(
                  response.message
                );

                this.isLoading = false;

                this.router.navigate([
                  '/dashboard'
                ]);

              },

              error: (error) => {

                console.error(error);

                this.isLoading = false;

                this.toastr.error(
                  'Failed to load profile'
                );

              }

            });

        },

        error: (error) => {

          console.error(error);

          this.isLoading = false;

          this.toastr.error(
            error?.error?.message ||
            'Login failed'
          );

        }

      });

  }

}