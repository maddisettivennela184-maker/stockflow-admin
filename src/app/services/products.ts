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
export class Products {

  private http = inject(HttpClient);

  baseUrl = environment.apiUrl

  // HEADERS
  getHeaders() {

    const token =
      localStorage.getItem('token') || '';

    return {

      Authorization:
        `Bearer ${token}`

    };

  }

  // GET PRODUCTS
  getProducts() {

    return this.http.get(
      `${this.baseUrl}/getAllProducts`,
      {
        headers: this.getHeaders()
      }
    );

  }

  // GET PRODUCT BY ID
  getProductById(id: string) {

    return this.http.get(
      `${this.baseUrl}/getProductById/${id}`,
      {
        headers: this.getHeaders()
      }
    );

  }

  // CREATE PRODUCT
  createProduct(data: any) {

    return this.http.post(
      `${this.baseUrl}/createProduct`,
      data,
      {
        headers: this.getHeaders()
      }
    );

  }

  // UPDATE PRODUCT
  updateProduct(
    id: string,
    data: any
  ) {

    return this.http.put(
      `${this.baseUrl}/updateProduct/${id}`,
      data,
      {
        headers: this.getHeaders()
      }
    );

  }

  // DELETE PRODUCT
  deleteProduct(id: string) {

    return this.http.delete(
      `${this.baseUrl}/deleteProduct/${id}`,
      {
        headers: this.getHeaders()
      }
    );

  }

}