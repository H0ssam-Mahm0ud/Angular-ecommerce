import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartsService {

  private apiUrl = "https://fakestoreapi.com/";

  constructor(private http: HttpClient) { }

  createNewCart(model: any) { 
    return this.http.post(this.apiUrl + `carts`, model);
  } 
}
