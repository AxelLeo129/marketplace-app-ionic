import { Component, EventEmitter, Input, OnInit, Output, ChangeDetectionStrategy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Strings } from 'src/app/enum/strings.enum';
import { Coupon } from 'src/app/interfaces/coupon.interface';
import { GeneralService } from 'src/app/services/general.service';

@Component({
  selector: 'app-coupons',
  templateUrl: './coupons.component.html',
  styleUrls: ['./coupons.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class CouponsComponent implements OnInit {

  @Input() orderTotal!: number;
  @Input() restaurant_id?: string;
  @Output() close: EventEmitter<any> = new EventEmitter();
  currency = Strings.CURRENCY;
  coupons: Coupon[] = [];
  isLoading: boolean = false;
  more!: boolean[];
  model = {
    title: 'Sorry! No offers for you',
    subTitle: 'Currently, there are no coupons available',
    icon: 'ticket',
    color: 'primary',
  };
  couponForm!: FormGroup;
  isSubmitting = false;

  /**
   * Constructor que inyecta los servicios necesarios.
   * @param generalService Servicio para realizar llamadas a la API
   * @param fb FormBuilder para inicializar formularios reactivos
   */
  constructor(private generalService: GeneralService, private fb: FormBuilder) {
    this.initForm();
  }

  /**
   * Hook de inicialización del componente.
   * Obtiene la lista de cupones disponibles.
   */
  ngOnInit() {
    this.getCoupons();
  }

  /**
   * Formatea y transforma el input del usuario a mayúsculas mientras escribe el código.
   * @param event Evento de entrada del input
   */
  onCouponInput(event: any): void {
    const value = (event.target?.value || '').toString().toUpperCase();
    this.couponForm.get('code')?.setValue(value, { emitEvent: false });
  }


  initForm() {
    this.couponForm = this.fb.group({
      code: [
        '', 
        [
          Validators.required,
          Validators.pattern(/^[A-Z0-9]+$/)
        ]
      ]
    });
  }

  /**
   * Intenta validar el código ingresado por el usuario llamando al backend.
   * Si el cupón es válido y está habilitado, se emite el evento `close()` con el cupón.
   */
  async applyCouponCode() {
    if (this.couponForm.invalid) return;

    const code = this.couponForm.value.code.trim().toUpperCase();
    this.isSubmitting = true;

    try {
      const res: any = await this.generalService.get(`/coupons/validate/${code}`);
      const coupon: Coupon = res.result;

      if (coupon && coupon.enabled) {
        this.closeModal(coupon);
      }
    } catch (err) {
      console.error('Cupón inválido o error:', err);
    } finally {
      this.isSubmitting = false;
    }
  }

  /**
   * Obtiene la lista de cupones activos desde el backend (de alcance `global`).
   * Calcula el ahorro potencial para cada cupón y actualiza la lista local.
   */
  async getCoupons() {
    try {
      this.isLoading = true;
      const couponsResponse: any = await this.generalService.get("/coupons?scope=global");
      const coupons: Coupon[] = couponsResponse?.result.items || [];
      if (coupons?.length > 0) {
        this.more = new Array(coupons.length).fill(false);
        coupons.map((coupon) => {
          coupon.max_discount = this.getSavedAmount(coupon);
          return coupon;
        });
        this.coupons = [...coupons];
      }
      this.isLoading = false;
    } catch (e) {
      this.isLoading = false;
      console.log(e);
    }
  }

  /**
   * Calcula el monto ahorrado potencial basado en el valor mínimo del pedido.
   * @param coupon Cupón a evaluar
   * @returns Número positivo si es aplicable, negativo si aún no aplica
   */
  getSavedAmount(coupon: Coupon) {
    let amt = 0;
    if (coupon?.max_discount) {
      amt = this.orderTotal - coupon.min_order_value;
      if (amt < 0) return amt;
    }
    return amt;
  }

  /**
   * Cierra el modal y emite el cupón seleccionado (si existe).
   * @param data Cupón seleccionado o vacío
   */
  closeModal(data?: any) {
    this.close.emit(data);
  }
}
