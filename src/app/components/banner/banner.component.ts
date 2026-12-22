import { Router } from '@angular/router';
import { Component, EventEmitter, Input, Output, ChangeDetectionStrategy } from '@angular/core';
import { IonicSlides } from '@ionic/angular/lazy';
import { Banner } from 'src/app/interfaces/banner.interface';

/**
 * Componente que muestra un carrusel de banners promocionales.
 * Permite la navegación a la tienda asociada al banner.
 * @export
 */
@Component({
  selector: 'app-banner',
  templateUrl: './banner.component.html',
  styleUrls: ['./banner.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class BannerComponent {

  swiperModules = [IonicSlides];
  @Input() bannerImages?: Banner[];
  @Output() reachEnd = new EventEmitter<void>();

  /**
   * Constructor del componente.
   * @param {Router} router Servicio de enrutamiento para navegación.
   */
  constructor(private router: Router) { }

  /**
   * Navega a la página de detalles del restaurante asociado al banner.
   * @param {Banner} data Objeto Banner seleccionado.
   * @returns {void}
   */
  goToRestaurant(data: Banner) {
    console.log(data);
    if(data?.store_id) {
      this.router.navigate(['/', 'tabs', 'restaurants', data.store_id]);
    }
  }

  /**
   * Método invocado al alcanzar el final del carrusel.
   * Emite el evento reachEnd para cargar más banners.
   * @returns {void}
   */
  onReachEnd() {
    this.reachEnd.emit();
  }

}
