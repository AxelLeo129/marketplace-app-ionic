import { ProductDetailsPageRoutingModule } from './product-details-routing.module';
import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { IonicModule } from "@ionic/angular/lazy";
import { ComponentsModule } from 'src/app/components/components.module';
import { ProductDetailsPage } from './product-details.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ProductDetailsPageRoutingModule,
    ComponentsModule
  ],
  declarations: [
    ProductDetailsPage
  ]
})
export class ProductDetailsPageModule {}