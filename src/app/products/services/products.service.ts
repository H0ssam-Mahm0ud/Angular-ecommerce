import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  constructor(private http: HttpClient) { }

  private apiUrl = "https://fakestoreapi.com/";

  getAllProducts() {
    return this.http.get(this.apiUrl + `products`);
  }

  getAllCategories(){
    return this.http.get(this.apiUrl + `products/categories`);
  }

  getProductsByCategory(categoryName: string) {
    return this.http.get(this.apiUrl + `products/category/`+categoryName);
  }

  getProductById(id: any) {
    return this.http.get(this.apiUrl + `products/`+id);
  }


}
