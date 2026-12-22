import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular/lazy';

import { AddressPageRoutingModule } from './address-routing.module';

import { AddressPage } from './address.page';
import { RouterModule } from '@angular/router';
import { ComponentsModule } from 'src/app/components/components.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule,
    AddressPageRoutingModule,
    ComponentsModule
  ],
  declarations: [AddressPage]
})
export class AddressPageModule {}
