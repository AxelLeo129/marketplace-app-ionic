import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular/lazy';

import { ItemsPageRoutingModule } from './items-routing.module';

import { ItemsPage } from './items.page';
import { RestaurantDetailComponent } from 'src/app/components/restaurant-detail/restaurant-detail.component';
import { ItemComponent } from 'src/app/components/item/item.component';
import { LoadingItemComponent } from 'src/app/components/loading-item/loading-item.component';
import { ComponentsModule } from 'src/app/components/components.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ItemsPageRoutingModule,
    ComponentsModule
  ],
  declarations: [
    ItemsPage, 
    RestaurantDetailComponent, 
    ItemComponent,
    LoadingItemComponent
  ]
})
export class ItemsPageModule {}
