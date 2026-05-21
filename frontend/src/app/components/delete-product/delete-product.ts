import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { ProductService } from '../../services/product';

@Component({
  selector: 'app-delete-product',
  standalone:true,
  imports:[FormsModule, RouterLink],
  templateUrl:'./delete-product.html',
  styleUrl:'./delete-product.css'
})
export class DeleteProductComponent{

  id:number = 0;

  message='';

  constructor(private service:ProductService){}

  deleteProduct(){

    this.service.deleteProduct(this.id).subscribe(()=>{

      this.message = 'Product Deleted Successfully';

    });

  }

}