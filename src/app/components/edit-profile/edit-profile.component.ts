import { Component, Input, OnInit, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { NgForm } from '@angular/forms';
import { LoginResponse } from 'src/app/interfaces/auth';
import { User } from 'src/app/models/user.model';
import { GeneralService } from 'src/app/services/general.service';
import { GlobalService } from 'src/app/services/global/global.service';
import { ProfileService } from 'src/app/services/profile/profile.service';

@Component({
  selector: 'app-edit-profile',
  templateUrl: './edit-profile.component.html',
  styleUrls: ['./edit-profile.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class EditProfileComponent implements OnInit {
  @Input() profile?: User;
  isSubmitted = false;
  @ViewChild('phoneInput') phoneInput: any;

  constructor(private generalService: GeneralService, private profileService: ProfileService, private global: GlobalService) { }

  ngOnInit() {
    setTimeout(() => {
      this.phoneInput.setFocus();
      console.log('enter');
    }, 500);
  }

  /**
   * Dismiss the modal
   */
  dismissModal(): void {
    this.global.modalDismiss();
  }

  async onSubmit(form: NgForm) {
    try {
      if (!form.valid) {
        return;
      }
      this.isSubmitted = true;
      if (this.profile?.email != form.value.email) {
        this.presentPasswordPrompt(form.value, this.profile?.email);
      } else {
        await this.profileService.updateProfile({ ...this.profile!, ...form.value });
        this.global.modalDismiss();
      }
      this.isSubmitted = false;
    } catch (e) {
      console.log(e);
      this.isSubmitted = false;
      this.global.errorToast();
    }
  }

  presentPasswordPrompt(data: any, currentEmail: string = "") {
    this.global.showAlert(
      'Ingrese su contraseña para cambiar su dirección de correo electrónico',
      'Verificar',
      [
        {
          text: 'Cancelar',
          role: 'cancel',
          handler: () => { },
        },
        {
          text: 'Verificar',
          handler: (inputData: any) => {
            if (inputData.password.trim() != '' && inputData.password.length >= 8) {
              this.generalService.post<LoginResponse, any>('/auth/login', { email: currentEmail, password: inputData.password }).then((data: LoginResponse | undefined) => {
                this.updateEmail(data, inputData.password);
              }).catch((err) => {
                console.log(err);
              })
            } else {
              this.global.errorToast('La contraseña debe tener al menos 8 caracteres');
            }
          },
        },
      ],
      [
        {
          name: 'password',
          type: 'password',
          placeholder: 'Contraseña',
        },
      ]
    );
  }

  async updateEmail(data: any, password: string) {
    try {
      await this.profileService.updateProfile({
        ...this.profile!,
        ...data,
        password
      });
      this.global.modalDismiss();
    } catch (e) {
      console.log(e);
      this.global.checkMessageForErrorToast(e);
    }
  }
}
