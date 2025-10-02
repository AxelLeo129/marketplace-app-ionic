import { NgModule, inject } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CartPage } from './cart.page';
//import { AuthService } from 'src/app/services/auth/auth.service';

const routes: Routes = [
  {
    path: '',
    component: CartPage
  },
  {
    path: 'address',
    loadChildren: () => import('../address/address.module').then( m => m.AddressPageModule)
  },
  {
    path: 'payment-option',
    loadChildren: () => import('../payment-option/payment-option.module').then( m => m.PaymentOptionPageModule),
    //canActivate: [async() => await inject(AuthService).authGuard()]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CartPageRoutingModule {}
