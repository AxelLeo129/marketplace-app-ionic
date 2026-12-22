import { Component, OnInit, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { IonModal } from '@ionic/angular/lazy';
import { GeneralService } from 'src/app/services/general.service';
//import { AuthService } from 'src/app/services/auth/auth.service';
import { GlobalService } from 'src/app/services/global/global.service';
import { StorageService } from 'src/app/services/storage/storage.service';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.page.html',
  styleUrls: ['./auth.page.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class AuthPage implements OnInit {
  segmentValue = '1';
  @ViewChild('forgot_pwd_modal') modal!: IonModal;
  reset_pwd_model = {
    email: '',
    otp: '',
    new_password: '',
  };
  resetPwd = false;
  resetPwdModel: any = {};

  constructor(private global: GlobalService, private generalService: GeneralService, private storageService: StorageService) {}

  ngOnInit() {}

  segmentChanged(event: any) {
    this.segmentValue = event.detail.value;
  }

  reset(event: any) {
    console.log(event);
    this.resetPwd = false;
    this.reset_pwd_model = {
      email: '',
      otp: '',
      new_password: '',
    };
  }

  openResetPwdModal(event: any) {
    this.resetPwd = true;
    this.getResetPwdData();
  }

  async sendResetPasswordEmailOtp(email: string) {
    try {
      this.global.showLoader();
      await this.generalService.post('/auth/send-verification-code', { email });
      this.reset_pwd_model = { ...this.reset_pwd_model, email };
      this.getResetPwdData();
      this.global.hideLoader();
    } catch (e) {
      console.log(e);
      this.global.hideLoader();
      let msg = 'Ingresa un correo electrónico válido';
      this.global.checkErrorMessageForAlert(msg, msg);
    }
  }

  async verifyResetPasswordOtp(otp: string) {
    try {
      this.global.showLoader();
      const response: any = await this.generalService.post('/auth/verify-code', { email: this.reset_pwd_model.email, code: otp });
      this.storageService.setStorage('token', response.token);
      this.reset_pwd_model = { ...this.reset_pwd_model, otp };
      this.getResetPwdData();
      this.global.hideLoader();
    } catch (e) {
      console.log(e);
      this.global.hideLoader();
      let msg = 'Ingresa la información correcta.';
      this.global.checkErrorMessageForAlert(msg, msg);
    }
  }

  async resetPassword(new_password: string) {
    try {
      this.global.showLoader();
      this.reset_pwd_model = { ...this.reset_pwd_model, new_password };
      this.getResetPwdData();
      this.generalService.post('/auth/reset-password', { password: new_password, repeat_password: new_password });
      this.global.hideLoader();
      this.modal.dismiss();
      this.global.successToast('Tu contraseña se ha cambiado correctamente. Inicia sesión ahora.');
    } catch (e) {
      console.log(e);
      this.global.hideLoader();
      let msg = 'Algo salió mal, por favor inténtalo de nuevo.';
      this.global.checkErrorMessageForAlert(msg, msg);
    }
  }

  getResetPwdData() {
    let data: any = {};
    let otp;
    let flag;
    if (this.reset_pwd_model?.email == '' && this.reset_pwd_model?.otp == '') {
      data = {
        title: 'Recuperar contraseña',
        subTitle:
          'Ingresa tu correo electrónico para el proceso de verificación, te enviaremos un código de verificación a tu correo.',
        button: 'ENVIAR',
      };
      otp = '';
      flag = 1;
    } else if (
      this.reset_pwd_model?.email != '' &&
      this.reset_pwd_model?.otp == ''
    ) {
      data = {
        email: this.reset_pwd_model?.email,
        title: 'Verica tu correo electrónico',
        subTitle: 'Introduzca el código de verificación enviado a su correo electrónico.',
        button: 'VERIFICAR',
      };
      flag = 2;
    } else {
      data = {
        title: 'Restablecer contraseña',
        subTitle: 'Ingrese su nueva contraseña, debe tener al menos 8 caracteres.',
        button: 'GUARDAR',
      };
      flag = 3;
    }
    this.resetPwdModel = { ...data, otp, flag };
  }
}
