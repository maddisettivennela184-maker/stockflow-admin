import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environment/environment';

@Injectable({
  providedIn: 'root',
})
export class Dashboards {
  private http = inject(HttpClient);

  baseUrl = environment.apiUrl

  getHeaders() {

    const token =
      localStorage.getItem('token');

    return {
      Authorization: `Bearer ${token}`
    };

  }

  // GET DASHBOARD
  getDashboard() {

    return this.http.get(
      `${this.baseUrl}/getDashboard`,
      {
        headers: this.getHeaders()
      }
    );

  }
}
