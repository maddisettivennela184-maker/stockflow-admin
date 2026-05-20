import {
  CommonModule
} from '@angular/common';

import {
  Component,
  inject,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { ToastrService } from 'ngx-toastr';
import { Setting } from '../../../services/setting';
@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './settings.html',
  styleUrl: './settings.css',
})
export class Settings implements OnInit {
  showForm = false;
  private cdr =
    inject(ChangeDetectorRef);
  createdAt = '';
  private fb =
    inject(FormBuilder);

  private settingsService =
    inject(Setting);

  private toastr =
    inject(ToastrService);

  isLoading = false;

  settingsForm: FormGroup =
    this.fb.group({

      defaultLowStockThreshold: [
        5,
        Validators.required
      ]

    });

  // INIT
  ngOnInit(): void {

    this.getSettings();

  }

  // GET SETTINGS
  getSettings() {

    this.isLoading = true;

    this.settingsService
      .getSettings()
      .subscribe({

        next: (response: any) => {

          this.settingsForm.patchValue({

            defaultLowStockThreshold:
              response.data
                .defaultLowStockThreshold

          });
          this.createdAt =
            response.data.createdAt;
          this.isLoading = false;
          this.cdr.detectChanges();

        },

        error: (error) => {

          console.error(error);

          this.isLoading = false;

          this.toastr.error(
            error?.error?.message ||
            'Failed to load settings'
          );

        }

      });

  }

  // UPDATE SETTINGS
  updateSettings() {

    if (this.settingsForm.invalid) {

      this.settingsForm.markAllAsTouched();

      this.toastr.warning(
        'Please fill required fields'
      );

      return;

    }

    this.isLoading = true;

    this.settingsService
      .updateSettings(
        this.settingsForm.value
      )
      .subscribe({

        next: (response: any) => {

          this.isLoading = false;

          this.toastr.success(
            response.message
          );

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
  // SHOW FORM
  showEditForm() {

    this.showForm = true;

  }

  // CANCEL
  cancelEdit() {

    this.showForm = false;

  }
}
