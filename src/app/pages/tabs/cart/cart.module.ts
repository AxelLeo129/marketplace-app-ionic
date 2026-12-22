import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular/lazy';

import { CartPageRoutingModule } from './cart-routing.module';

import { CartPage } from './cart.page';
import { ComponentsModule } from 'src/app/components/components.module';
import { CartItemComponent } from 'src/app/components/cart-item/cart-item.component';
import { CouponsComponent } from 'src/app/components/coupons/coupons.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CartPageRoutingModule,
    ComponentsModule,
    ReactiveFormsModule
  ],
  declarations: [
    CartPage,
    CartItemComponent, 
    CouponsComponent
  ]
})
export class CartPageModule {}
