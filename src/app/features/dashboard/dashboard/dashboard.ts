import {
  CommonModule
} from '@angular/common';
import {
  ChangeDetectorRef,
  Component,
  inject,
  OnInit
} from '@angular/core';
import { Dashboards } from '../../../services/dashboards';
@Component({
  selector: 'app-dashboard',
  standalone: true,

  imports: [
    CommonModule
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {

  private dashboardService =
    inject(Dashboards);

  private cdr =
    inject(ChangeDetectorRef);

  isLoading = false;

  dashboardData: any = {

    totalProducts: 0,

    totalQuantity: 0,

    lowStockItems: []

  };

  // INIT
  ngOnInit(): void {

    this.getDashboard();

  }

  // GET DASHBOARD
  getDashboard() {

    this.isLoading = true;

    this.dashboardService
      .getDashboard()
      .subscribe({

        next: (response: any) => {

          console.log(response);

          this.dashboardData =
            response.data;

          this.isLoading = false;

          this.cdr.detectChanges();

        },

        error: (error) => {

          console.error(error);

          this.isLoading = false;

        }

      });

  }
}
