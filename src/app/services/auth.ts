import {
  HttpClient
} from '@angular/common/http';

import {
  inject,
  Injectable
} from '@angular/core';
import { environment } from '../../environment/environment';

@Injectable({
  providedIn: 'root',
})
export class Auth {

  private http = inject(HttpClient);

  baseUrl = environment.apiUrl

  // REGISTER
  register(data: any) {

    return this.http.post(
      `${this.baseUrl}/signup`,
      data
    );

  }

  // LOGIN
  login(data: any) {

    return this.http.post(
      `${this.baseUrl}/login`,
      data
    );

  }

  // GET PROFILE
  getProfile() {

    return this.http.get(
      `${this.baseUrl}/getProfile`,
      {
        headers: {
          Authorization:
            `Bearer ${this.getToken()}`
        }
      }
    );

  }

  // SAVE TOKEN
  saveToken(token: string) {

    localStorage.setItem(
      'token',
      token
    );

  }

  // GET TOKEN
  getToken(): string {

    return localStorage.getItem('token') || '';

  }

  // SAVE USER
  saveUser(user: any) {

    localStorage.setItem(
      'user',
      JSON.stringify(user)
    );

  }

  // GET USER
  getUser() {

    const user =
      localStorage.getItem('user');

    return user
      ? JSON.parse(user)
      : null;

  }

  // LOGOUT
  logout() {

    localStorage.removeItem('token');

    localStorage.removeItem('user');

  }

  // CHECK LOGIN
  isLoggedIn(): boolean {

    return !!this.getToken();

  }

}