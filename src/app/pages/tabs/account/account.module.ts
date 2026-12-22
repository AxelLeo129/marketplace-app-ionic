import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular/lazy';

import { AccountPageRoutingModule } from './account-routing.module';

import { AccountPage } from './account.page';
import { RouterModule } from '@angular/router';
import { ComponentsModule } from 'src/app/components/components.module';
import { EditProfileComponent } from 'src/app/components/edit-profile/edit-profile.component';
import { RateComponent } from 'src/app/components/rate/rate.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AccountPageRoutingModule,
    RouterModule,
    ComponentsModule
  ],
  declarations: [AccountPage, RateComponent, EditProfileComponent]
})
export class AccountPageModule {}
