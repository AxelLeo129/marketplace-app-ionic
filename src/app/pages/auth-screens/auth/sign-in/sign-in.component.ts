import { Component, EventEmitter, Output, ChangeDetectionStrategy } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LoginResponse } from 'src/app/interfaces/auth';
import { GeneralService } from 'src/app/services/general.service';
import { GlobalService } from 'src/app/services/global/global.service';
import { StorageService } from 'src/app/services/storage/storage.service';

/**
 * * Componente de la pantalla de inicio de sesión.
 */
@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.component.html',
  styleUrls: ['./sign-in.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class SignInComponent {

  public form!: FormGroup;
  public type = true;
  public isLogin = false;
  @Output() resetPwd: EventEmitter<any> = new EventEmitter();
  private pattern: any = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  /**
   * Constructor del componente SignInComponent.
   * @param router - Servicio de enrutamiento de Angular.
   * @param generalService - Servicio general para manejar peticiones HTTP.
   * @param storageService - Servicio para manejar almacenamiento local.
   * @param global - Servicio global para manejar configuraciones y utilidades.
   */
  constructor(private router: Router, private generalService: GeneralService, private storageService: StorageService, private global: GlobalService) {
    this.initForm();
  }

  /**
   * Inicializa el formulario de inicio de sesión.
   */
  initForm() {
    this.form = new FormGroup({
      email: new FormControl("", [Validators.required, Validators.pattern(this.pattern)]),
      password: new FormControl("", [Validators.required]),
    });
  }

  /**
   * Cambia el tipo de contraseña entre texto y contraseña.
   */
  changeType() {
    this.type = !this.type;
  }

  /**
   * Verifica si el campo de correo electrónico es válido.
   * @returns true si el campo es válido, false en caso contrario.
   */
  async onSubmit() {
    if (!this.form.valid) {
      this.form.markAllAsTouched();
      return;
    }
    await this.login();
  }

  /**
   * Verifica si el campo de correo electrónico es válido.
   * @returns true si el campo es válido, false en caso contrario.
   */
  async login() {
    this.isLogin = true;
    const body = {
      email: this.form.value.email,
      password: this.form.value.password,
      app: 'mobile',
    }
    try {
      const data = await this.generalService.post<LoginResponse, any>('/auth/login', body)
      if (data) {
        this.storageService.setStorage('token', data.access_token);
        this.storageService.setStorage('user', JSON.stringify(data.user));
        const fcmToken = await this.storageService.getStorage('fcm-token');
        if (fcmToken.value) {
          await this.generalService.post('/subscribe', { "token": fcmToken.value, "user_id": data.user._id });
        }
        this.isLogin = false;
        this.form.reset();
        this.router.navigate(['/tabs/home']);
      } else {
        this.isLogin = false;
        this.global.errorToast('Credenciales incorrectas, por favor intente de nuevo.');
      }
    } catch (error) {
      this.isLogin = false;
      this.global.errorToast('Credenciales incorrectas, por favor intente de nuevo.');
    }
  }

  /**
   * Cambia a la pantalla de registro.
   */
  forgotPassword() {
    this.resetPwd.emit(true);
  }

}
