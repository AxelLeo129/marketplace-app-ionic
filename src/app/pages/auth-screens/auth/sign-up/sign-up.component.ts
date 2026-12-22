import { GeneralService } from 'src/app/services/general.service';
import { Component, EventEmitter, Output, ChangeDetectionStrategy } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { GlobalService } from 'src/app/services/global/global.service';

/**
 * Componente encargado del registro de nuevos usuarios.
 * Incluye validación de formulario, gestión del estado de carga
 * y emisión de evento para cambiar de segmento tras el registro exitoso.
 */
@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class SignUpComponent {

  public form!: FormGroup;
  public type = true;
  public type1 = true;
  public isLoading: boolean = false;
  private pattern: any = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  
  /**
   * Evento que emite cuando el usuario cambia de segmento (por ejemplo, a "iniciar sesión").
   * @event
   */
  @Output() segmentChange: EventEmitter<any> = new EventEmitter();

  /**
   * Constructor del componente.
   * @param generalService Servicio para realizar peticiones HTTP al backend.
   * @param global Servicio global para mostrar alertas y mensajes al usuario.
   */
  constructor(private generalService: GeneralService, private global: GlobalService) {
    this.initForm();
  }

  /**
   * Inicializa el formulario reactivo con validaciones necesarias.
   */
  initForm(): void {
    this.form = new FormGroup({
      name: new FormControl("", [Validators.required]),
      lastName: new FormControl("", [Validators.required]),
      phone: new FormControl("", [Validators.required, Validators.minLength(8), Validators.maxLength(8)]),
      email: new FormControl("", [Validators.required, Validators.pattern(this.pattern)]),
      password: new FormControl("", [Validators.required, Validators.minLength(8)]),
      c_password: new FormControl("", [Validators.required, Validators.minLength(8)]),
    });
  }

  /**
   * Alterna la visibilidad del campo de contraseña principal.
   */
  changeType() {
    this.type = !this.type;
  }

  /**
   * Alterna la visibilidad del campo de confirmación de contraseña.
   */
  changeType1() {
    this.type1 = !this.type1;
  }

  /**
   * Maneja el envío del formulario de registro.
   * Valida los campos y ejecuta el proceso de registro si todo es correcto.
   */
  onSubmit() {
    if (!this.form.valid) {
      this.form.markAllAsTouched();
      return;
    }
    if (this.form.value.password !== this.form.value.c_password) {
      this.global.showAlert("Contraseñas no coinciden.", "Error", ["Aceptar"]);
      return;
    }
    this.register();
  }

  /**
   * Realiza el registro del usuario enviando los datos al backend.
   * Muestra alertas según el resultado de la petición.
   */
  register() {
    this.isLoading = true;
    const body = {
      email: this.form.value.email,
      password: this.form.value.password,
      repeat_password: this.form.value.c_password,
      phone: this.form.value.phone,
      first_name: this.form.value.name,
      last_name: this.form.value.lastName,
      apps: ["mobile"]
    }
    this.generalService.post('/auth/register', body).then((data: any) => {
      if (data) {
        this.isLoading = false;
        this.form.reset();
        this.global.showAlert("Revise su correo electrónico para confirmar el registro.", "Registro exitoso", ["Aceptar"]);
        this.segmentChange.emit({detail: {value: '1'}});
      } else {
        this.isLoading = false;
        this.global.showAlert("Error de conexión, por favor intente de nuevo.", "Registro fallido", ["Aceptar"]);
      }
    }).catch((err) => {
      this.isLoading = false;
      this.global.showAlert(err.status == 409 ? 'El usuario ya está registrado.' : "Error de conexión, por favor intente de nuevo.", "Registro fallido", ["Aceptar"]);
    });
  }

}