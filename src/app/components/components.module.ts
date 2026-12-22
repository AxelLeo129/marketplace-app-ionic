import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular/lazy';
import { EmptyScreenComponent } from './empty-screen/empty-screen.component';
import { SearchLocationComponent } from './search-location/search-location.component';
import { RatingComponent } from './rating/rating.component';
import { BirthDayComponent } from './birth-day/birth-day.component';
import { ProductComponent } from './product/product.component';
import { ReactiveFormsModule } from '@angular/forms';
import { OrderComponent } from './order/order.component';

const components = [
  EmptyScreenComponent,
  SearchLocationComponent,
  RatingComponent,
  BirthDayComponent,
  ProductComponent,
  OrderComponent
];

@NgModule({
  declarations: [...components],
  imports: [
    IonicModule,
    CommonModule,
    ReactiveFormsModule,
  ],
  exports: [...components]
})
export class ComponentsModule { }
