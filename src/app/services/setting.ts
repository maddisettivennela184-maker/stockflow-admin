import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environment/environment';

@Injectable({
  providedIn: 'root',
})
export class Setting {

  private http = inject(HttpClient);

  baseUrl = environment.apiUrl

  getHeaders() {

    const token =
      localStorage.getItem('token');

    return {
      Authorization: `Bearer ${token}`
    };

  }

  // GET SETTINGS
  getSettings() {

    return this.http.get(
      `${this.baseUrl}/getSettings`,
      {
        headers: this.getHeaders()
      }
    );

  }

  // UPDATE SETTINGS
  updateSettings(data: any) {

    return this.http.put(
      `${this.baseUrl}/updateSettings`,
      data,
      {
        headers: this.getHeaders()
      }
    );

  }
}
