import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product';

@Component({
  selector: 'app-sale-product',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './sale-product.html',
  styleUrls: ['./sale-product.css']
})

export class SaleProductComponent {

  id:number = 0;
  quantity:number = 0;

  constructor(private productService: ProductService){}

  submitSale(){

    this.productService
      .saleProduct(this.id, this.quantity)
      .subscribe({

        next:(res:any)=>{

          alert(res.message);

        },

        error:(err)=>{

          console.log(err);

          alert("Error updating stock");

        }

      });

  }

}