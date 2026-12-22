import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { GlobalService } from 'src/app/services/global/global.service';
import { Order } from 'src/app/models/order.model';
import { Strings } from 'src/app/enum/strings.enum';
import { status } from 'src/app/utils/constants';

/**
 * Componente que muestra la información de una orden,
 * permitiendo al usuario navegar al detalle de la misma.
 *
 * @export
 * @class OrderComponent
 */
@Component({
  selector: 'app-order',
  templateUrl: './order.component.html',
  styleUrls: ['./order.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class OrderComponent {
  
  @Input() order?: Order;
  currency = Strings.CURRENCY;
  public orderStatus = status;

   /**
   * Crea una instancia de OrderComponent.
   * @param {GlobalService} global Servicio global para navegación y utilidades.
   */
  constructor(private global: GlobalService) {}

  /**
   * Navega a la página de detalle de la orden.
   * Se invoca al hacer click en la tarjeta de la orden.
   * @returns {void}
   */
  track() {
    this.global.navigate(['/', 'tabs', 'orders', this.order?._id]);
  }

}