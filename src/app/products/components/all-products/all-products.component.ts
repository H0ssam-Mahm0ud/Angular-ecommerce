import { Component, OnInit } from '@angular/core';
import { ProductsService } from '../../services/products.service';
import { SpinnerComponent } from "../../../shared/components/spinner/spinner.component";
import { CommonModule } from '@angular/common';
import { SelectComponent } from "../../../shared/components/select/select.component";
import { ProductComponent } from '../product/product.component';
import { RouterLink } from '@angular/router';
import { Product } from '../../models/product';
  
@Component({
  selector: 'app-all-products',
  imports: [SpinnerComponent, CommonModule, SelectComponent, ProductComponent],
  templateUrl: './all-products.component.html',
  styleUrl: './all-products.component.css'
})
export class AllProductsComponent implements OnInit {

  products: Product[] = [];
  categories: any[] = [];
  loading: boolean = false;
  cartProducts:any[] = [];

  constructor(private _productsService: ProductsService) { }
  
  ngOnInit(): void {
    this.getProducts()
    this.getCategories()
  }

  getProducts(){
    this.loading = true
    this._productsService.getAllProducts().subscribe((data:any) => {
      this.products = data;
      this.loading = false;
    },
    (error) => {
      this.loading = false;
      alert("Error getting the data from api..");
    });
  }

  getCategories(){
    this.loading = true
    this._productsService.getAllCategories().subscribe((data:any) => {
      // console.log(data);
      this.categories = data;
      this.loading = false;
    },
    (error) => {
      this.loading = false;
      alert("Error getting the data from api..");
    });
  }

  filterCategory(event: any){
    let value = event.target.value;
    if(value == "All"){
      this.getProducts();
      return;
    }else{
      this.getProductsByCategory(value);
    }
  }

  getProductsByCategory(categoryName: string){
    this.loading = true;
    this._productsService.getProductsByCategory(categoryName).subscribe((data:any) => {
      this.products = data;
      this.loading = false;
    },
    (error) => {
      this.loading = false;
      alert("Error getting the data from api..");
    });
  }
  

  // Json.stringify ==> Converts a JavaScript object or value to a JSON string ==> send data as object
  // Json.parse ==> Converts a JSON string to a JavaScript object ==> receive data as object
  addToCart(event: any){
    if("cart" in localStorage){
      this.cartProducts = JSON.parse(localStorage.getItem("cart")!);
      let exist = this.cartProducts.find(item => item.item.id == event.item.id);
      if(exist){
        alert("Product already in cart");
      }else{
        this.cartProducts.push(event);
        localStorage.setItem("cart", JSON.stringify(this.cartProducts));
      }
    }else{
      this.cartProducts.push(event);
      localStorage.setItem("cart", JSON.stringify(this.cartProducts));
    }
  }
  

}
