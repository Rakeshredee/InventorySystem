import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product';

@Component({
  selector: 'app-add-product',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-product.html',
  styleUrl: './add-product.css'
})
export class AddProductComponent {

  product = {
    name:'',
    price:null,
    quantity:null,
    reorder_level:null
  };

  constructor(
    private service: ProductService,
    private router: Router
  ) {}

  addProduct() {

    this.service.addProduct(this.product).subscribe(() => {

      alert("Product Added Successfully");

      this.router.navigate(['/products']);

    });

  }

}