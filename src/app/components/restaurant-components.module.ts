import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RestaurantComponent } from './restaurant/restaurant.component';
import { IonicModule } from '@ionic/angular/lazy';
import { LoadingRestaurantComponent } from './loading-restaurant/loading-restaurant.component';
import { PipesModule } from '../pipes/pipes.module';

const components = [
  RestaurantComponent,
  LoadingRestaurantComponent
];

@NgModule({
  declarations: [...components],
  imports: [
    IonicModule,
    CommonModule,
    PipesModule
  ],
  exports: [...components]
})
export class RestaurantComponentsModule { }
