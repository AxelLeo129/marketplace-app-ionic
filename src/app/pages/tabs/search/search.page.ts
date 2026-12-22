import { Component, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { GlobalService } from 'src/app/services/global/global.service';
import { Product } from 'src/app/interfaces/product.interface';
import { GeneralService } from 'src/app/services/general.service';
import { NavController } from '@ionic/angular/lazy';

/**
 * Página de búsqueda de productos y restaurantes.
 * Permite filtrar por texto, mostrar resultados paginados
 * y cargar más elementos con scroll infinito.
 */
@Component({
  selector: 'app-search',
  templateUrl: './search.page.html',
  styleUrls: ['./search.page.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class SearchPage {

  @ViewChild('searchInput') sInput: any;
  model: any = {
    icon: 'search-outline',
    title: 'No se encontraron productos y/o restaurantes',
  };
  isLoading: boolean = false;
  query: any;
  products: Array<Product & {store_id: string, product_id: string}> = [];
  restaurants: any[] = [];
  pageProducts = 1;
  pageRestaurants = 1;
  perPage = 5;
  moreProducts = true;
  moreRestaurants = true;

  /**
   * Constructor de la página de búsqueda.
   * @param {GlobalService} global Servicio global para gestión de estados y utilidades.
   * @param {GeneralService} generalService Servicio para realizar peticiones HTTP.
   * @param {NavController} navCtrl Controlador de navegación de Ionic.
   */
  constructor(public global: GlobalService, private generalService: GeneralService, private navCtrl: NavController) { }

  /**
   * Ciclo de vida de Ionic que se ejecuta antes de mostrar la vista.
   * Aplica foco al campo de búsqueda después de un breve retardo.
   * @returns {void}
   */
  ionViewWillEnter() {
    setTimeout(() => {
      this.sInput.setFocus();
    }, 500);
  }

  /**
   * Maneja el evento de cambio en el campo de búsqueda.
   * Convierte el texto ingresado a minúsculas y dispara la consulta.
   * @param {Event} event Evento de cambio con detalle del valor.
   * @returns {Promise<void>}
   */
  async onSearchChange(event: any) {
    this.query = event.detail.value.toLowerCase();
    this.querySearch();
  }

  /**
   * Realiza la búsqueda de productos y restaurantes de forma paralela.
   * Muestra un indicador de carga durante la petición y maneja errores.
   * @returns {Promise<void>}
   */
  private async querySearch() {
    if (!this.query) {
      return this.navCtrl.back();
    }

    // reset inicial
    this.isLoading = true;
    this.pageProducts = 1;
    this.pageRestaurants = 1;
    this.moreProducts = true;
    this.moreRestaurants = true;
    this.products = [];
    this.restaurants = [];

    try {                    
      const [prodRes, storeRes]: any = await Promise.all([
        this.generalService.get<{result: {items: any[]}}>(`/store-categories/search?product_name=${this.query}`),
        this.generalService.get(`/stores?page=${this.pageRestaurants}&per_page=${this.perPage}&search=${this.query}`)
      ]);       
      this.products = prodRes.result.items || [];
      this.restaurants = storeRes.result.items || [];
    } catch (e) {
      console.error(e);
      this.global.checkMessageForErrorToast(e);
    } finally {
      this.isLoading = false;
    }
  }

  /**
   * Carga la siguiente página de productos cuando se activa el infinite scroll.
   * @param event Objeto del evento ionInfinite para completar o deshabilitar el scroll.
   */
  async loadMoreProducts(event: any) {
    if (!this.moreProducts) {
      event.target.complete();
      event.target.disabled = true;
      return;
    }
    this.pageProducts++;
    try {
      const res: any = await this.generalService.get(
        `/products?page=${this.pageProducts}&per_page=${this.perPage}&search=${this.query}`
      );
      const items = res.result.items || [];
      this.products.push(...items);

      // si llegó al final, deshabilita
      if (items.length < this.perPage) {
        this.moreProducts = false;
        event.target.disabled = true;
      }
    } catch (e) {
      console.error(e);
    } finally {
      event.target.complete();
    }
  }

  /**
   * Carga la siguiente página de restaurantes cuando se activa el infinite scroll.
   * @param event Objeto del evento ionInfinite para completar o deshabilitar el scroll.
   */
  async loadMoreRestaurants(event: any) {
    if (!this.moreRestaurants) {
      event.target.complete();
      event.target.disabled = true;
      return;
    }
    this.pageRestaurants++;
    try {
      const res: any = await this.generalService.get(
        `/stores?page=${this.pageRestaurants}&per_page=${this.perPage}&search=${this.query}`
      );
      const items = res.result.items || [];
      this.restaurants.push(...items);

      if (items.length < this.perPage) {
        this.moreRestaurants = false;
        event.target.disabled = true;
      }
    } catch (e) {
      console.error(e);
    } finally {
      event.target.complete();
    }
  }

}