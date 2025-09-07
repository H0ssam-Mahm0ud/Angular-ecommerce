import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductsService } from '../../services/products.service';
import { SpinnerComponent } from "../../../shared/components/spinner/spinner.component";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-details',
  imports: [SpinnerComponent, CommonModule],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent implements OnInit {

  id:any 
  data:any = {}
  loading:boolean = false

  constructor(private route: ActivatedRoute, private _productsService: ProductsService) {
   this.id = this.route.snapshot.paramMap.get('id');
   console.log(this.id);
  }

  ngOnInit(): void {
    this.getProduct()
  }

  getProduct(){
    this.loading = true
    this._productsService.getProductById(this.id).subscribe((res:any) => {
      this.loading = false
      this.data = res
    },error =>{
      this.loading = false
      alert("Error getting the data from api..");
    })
  }

}
