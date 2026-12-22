import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular/lazy';

import { SearchPageRoutingModule } from './search-routing.module';

import { SearchPage } from './search.page';
import { RouterModule } from '@angular/router';
import { ComponentsModule } from 'src/app/components/components.module';
import { RestaurantComponentsModule } from 'src/app/components/restaurant-components.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule,
    SearchPageRoutingModule,
    ComponentsModule,
    RestaurantComponentsModule
  ],
  declarations: [SearchPage]
})
export class SearchPageModule {}
