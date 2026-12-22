import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular/lazy';

import { OrderDetailPageRoutingModule } from './order-detail-routing.module';

import { OrderDetailPage } from './order-detail.page';
import { RouterModule } from '@angular/router';
import { TrackComponent } from 'src/app/components/track/track.component';
import { ComponentsModule } from 'src/app/components/components.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule,
    OrderDetailPageRoutingModule,
    ComponentsModule
  ],
  declarations: [OrderDetailPage, TrackComponent]
})
export class OrderDetailPageModule {}
