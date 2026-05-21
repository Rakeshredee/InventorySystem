import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { ProductService } from '../../services/product';

@Component({
  selector:'app-update-product',
  standalone:true,
  imports:[FormsModule],
  templateUrl:'./update-product.html',
  styleUrl:'./update-product.css'
})
export class UpdateProductComponent{

  id:number = 0;

  product:any = {
    name:'',
    price:0,
    quantity:0,
    reorder_level:0
  };

  message='';

  constructor(private service:ProductService){}

  getProduct(){

    this.service.getProduct(this.id).subscribe((data:any)=>{

      this.product = data;

    });

  }

  updateProduct(){

    this.service.updateProduct(this.id, this.product).subscribe(()=>{

      this.message = 'Product Updated Successfully';

    });

  }

}