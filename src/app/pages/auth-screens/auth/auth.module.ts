import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular/lazy';

import { AuthPageRoutingModule } from './auth-routing.module';

import { AuthPage } from './auth.page';
import { NgOtpInputModule } from 'ng-otp-input';
import { OtpInputComponent } from './otp-input/otp-input.component';
import { SignInComponent } from './sign-in/sign-in.component';
import { SignUpComponent } from './sign-up/sign-up.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { RouterModule } from '@angular/router';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule, 
    ReactiveFormsModule,
    AuthPageRoutingModule,
    NgOtpInputModule
  ],
  declarations: [AuthPage, OtpInputComponent, SignInComponent, SignUpComponent, ResetPasswordComponent]
})
export class AuthPageModule {}
