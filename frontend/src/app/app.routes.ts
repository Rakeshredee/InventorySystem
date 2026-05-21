import { Routes } from '@angular/router';

import { HomeComponent } from './components/home/home';

import { ProductListComponent } from './components/product-list/product-list';

import { AddProductComponent } from './components/add-product/add-product';

import { UpdateProductComponent } from './components/update-product/update-product';

import { DeleteProductComponent } from './components/delete-product/delete-product';

import { SaleProductComponent } from './components/sale-product/sale-product';

export const routes: Routes = [

  {
    path:'',
    component:HomeComponent
  },

  {
    path:'products',
    component:ProductListComponent
  },

  {
    path:'add',
    component:AddProductComponent
  },

  {
    path:'update',
    component:UpdateProductComponent
  },

  {
    path:'delete',
    component:DeleteProductComponent
  },

  {
    path:'sale',
    component:SaleProductComponent
  }

];