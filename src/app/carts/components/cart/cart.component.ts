import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CartsService } from '../../services/carts.service';

@Component({
  selector: 'app-cart',
  imports: [FormsModule, CommonModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent implements OnInit {

  cartProducts: any[] = [];
  totalPrice: any = 0;
  success: boolean = false;

  constructor(private _cartService: CartsService) { }

  ngOnInit(): void {
    this.getCartProducts();
  }

  getCartProducts() {
    if ("cart" in localStorage) {
      this.cartProducts = JSON.parse(localStorage.getItem("cart")!);
    }
    console.log(this.cartProducts);
    this.getCartTotalPrice();
  }

  getCartTotalPrice() {
    this.totalPrice = 0;
    for (let item of this.cartProducts) {
      this.totalPrice += item.item.price * item.amount;
    }
  }

  increaseAmount(item: number) {
    this.cartProducts[item].amount++;
    this.getCartTotalPrice();
    localStorage.setItem("cart", JSON.stringify(this.cartProducts));
  }

  decreaseAmount(item: number) {
    if (this.cartProducts[item].amount > 1) {
      this.cartProducts[item].amount--;
      this.getCartTotalPrice();
      localStorage.setItem("cart", JSON.stringify(this.cartProducts));
    }
  }

  detectChanges() {
    this.getCartTotalPrice();
    localStorage.setItem("cart", JSON.stringify(this.cartProducts));
  }


  removeItem(item: number) {
    this.cartProducts.splice(item, 1);
    this.getCartTotalPrice();
    localStorage.setItem("cart", JSON.stringify(this.cartProducts));
  }

  clearCart(){
    this.cartProducts = [];
    this.getCartTotalPrice();
    localStorage.setItem("cart", JSON.stringify(this.cartProducts));
  }


  addCart(){
    let products = this.cartProducts.map(item => {
      return { id: item.item.id, amount: item.amount }
    })
    let data ={
      userId : 1,
      date : new Date(),
      products: products
    }

    this._cartService.createNewCart(data).subscribe(res => {
      this.success = true;
    })
    console.log(data);
  }



}
