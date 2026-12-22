import { isAddress } from './../../../utils/utilities';
import { GeneralService } from './../../../services/general.service';
import { ChangeDetectorRef, Component, OnDestroy, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { IonicSlides, ViewWillEnter } from '@ionic/angular/lazy';
import { NavigationEnd, Router } from '@angular/router';
import { filter, Subscription } from 'rxjs';
import { GlobalService } from 'src/app/services/global/global.service';
import { SearchLocationComponent } from 'src/app/components/search-location/search-location.component';
import { Banner } from 'src/app/interfaces/banner.interface';
import { Restaurant } from 'src/app/interfaces/restaurant.interface';
import { BirthDayComponent } from 'src/app/components/birth-day/birth-day.component';
import { StorageService } from 'src/app/services/storage/storage.service';
import { Address } from 'src/app/models/address.model';
import { Order } from 'src/app/models/order.model';
import { Capacitor } from '@capacitor/core';

/**
 * Componente de la página de inicio.
 * Muestra banners, órdenes en curso, restaurantes cercanos y favoritos,
 * implementa paginación e infinite scroll en cada sección.
 */
@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class HomePage implements OnDestroy, OnInit {

  swiperModules = [IonicSlides];
  banners: Banner[] = [];
  restaurants: Restaurant[] = [];
  favorites: Restaurant[] = [];
  isLoading: boolean = false;
  pageBanners = 1;
  perPageBanners = 2;
  moreBanners = true;


  private modalRef: HTMLIonModalElement | string | Address = "";
  private sub!: Subscription;


  public location = {} as Address;
  public orders: Order[] = [];

  // PAGINACIÓN ÓRDENES
  pageOrders = 1;
  perPageOrders = 2;
  moreOrders = true;

  // PAGINACIÓN RESTAURANTES
  pageRestaurants = 1;
  perPageRestaurants = 5;
  moreRestaurants = true;

  // PAGINACIÓN FAVORITOS
  pageFavorites = 1;
  perPageFavorites = 5;
  moreFavorites = true;

  /**
   * Constructor del componente HomePage.
   * @param router - Servicio de enrutamiento de Angular.
   * @param global - Servicio global para manejar configuraciones y utilidades.
   * @param storageService - Servicio para manejar almacenamiento local.
   * @param generalService - Servicio general para manejar peticiones HTTP.
   */
  constructor(
    private router: Router,
    private global: GlobalService,
    private storageService: StorageService,
    private generalService: GeneralService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.sub = this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(async (event: NavigationEnd) => {
        if (event.urlAfterRedirects.startsWith('/tabs/home')) {
          await this.getData();
        }
      });

    this.global.onEvent('refreshOrdersList', async () => {
      await this.getOrders(true);
    });
  }

  /**
   * Método que se ejecuta al destruir el componente.
   * Se utiliza para limpiar suscripciones y resetear el servicio de direcciones.
   */
  async getData() {
    this.global.showLoader();
    this.isLoading = true;

    this.global.customStatusbar(true);

    const storageResponse = await this.storageService.getStorage('user');
    const user = JSON.parse(storageResponse.value!);

    if (user?.onboarding.step == 1) {
      try {
        await this.generalService.patch('/users/onboarding/NEXT', { "step": "EMAIL_VERIFIED" });
        const response: any = await this.generalService.get('/users/my-profile');
        if (response && response?.result) {
          this.storageService.setStorage('user', JSON.stringify(response.result));
        }
      } catch (e) {
        this.global.checkErrorMessageForAlert(e, 'Error al verificar el correo electrónico');
      } finally {
        this.global.hideLoader();
      }
    }

    if (!user?.birthdate) {
      const ageModal = await this.global.createModal({
        component: BirthDayComponent,
        cssClass: 'home-modal',
        backdropDismiss: false
      });

      await ageModal;
    }

    const response = this.storageService.getSession('selected-address');
    const address = JSON.parse(response!);

    if (!address) this.searchLocation('home', 'home-modal');
    else this.location = address;

    await this.getBanners(true);
    await this.getOrders(true);
    await this.getRestaurants(true);
    await this.getFavorites(true);
    this.global.hideLoader();
    this.isLoading = false;
  }

  /**
   * Obtiene órdenes en curso del usuario con paginación.
   * @param reset Reinicia paginación y lista si es true.
   */
  async getOrders(reset = false) {
    if (reset) {
      this.pageOrders = 1;
      this.orders = [];
      this.moreOrders = true;
    }

    const res = await this.generalService.get<{ result: { items: Order[], total_items: number } }>(`/orders/client/in-progress?page=${this.pageOrders}&per_page=${this.perPageOrders}`);
    const items: Order[] = res.result.items;
    this.orders.push(...items);
    this.cdr.detectChanges();
    if (res.result.total_items <= this.orders.length) this.moreOrders = false;
  }

  /**
   * Maneja evento de infinite scroll para cargar más órdenes.
   * @param event Evento generado por ion-infinite-scroll.
   */
  async loadMoreOrders() {
    if (!this.moreOrders) {      
      return;
    }
    this.isLoading = true;
    this.pageOrders++;
    await this.getOrders();
    this.isLoading = false;    
  }

  /**
   * Obtiene restaurantes genéricos.
   */
  async getRestaurants(reset = false) {
    if (!this.location?.latitud) {      
      return
    };
    if (reset) {
      this.pageRestaurants = 1;
      this.restaurants = [];
      this.moreRestaurants = true;
    }

    const radius: any = await this.generalService.get('/config/radius');
    const res = await this.generalService.get<{ result: { items: Restaurant[] } }>(`/stores/nearby?lat=${this.location.latitud}&lng=${this.location.longitud}&radius=${radius?.result?.value}&page=${this.pageRestaurants}&per_page=${this.perPageRestaurants}`);
    const items: Restaurant[] = res.result.items;
    this.restaurants.push(...items);
    if (items.length < this.perPageRestaurants) this.moreRestaurants = false;
  }

  /**
   * Maneja evento de infinite scroll para cargar más restaurantes.
   * @param event Evento generado por ion-infinite-scroll.
   */
  async loadMoreRestaurants(event: any) {
    if (!this.moreRestaurants) {
      event.target.complete();
      event.target.disabled = true;
      return;
    }
    this.isLoading = true;
    this.pageRestaurants++;
    await this.getRestaurants();
    this.isLoading = false;
    event.target.complete();
  }

  /**
   * Obtiene restaurantes favoritos del usuario.
   */
  async getFavorites(reset = false) {
    if (reset) {
      this.pageFavorites = 1;
      this.favorites = [];
      this.moreFavorites = true;
    }
    const res = await this.generalService.get<{ result: { items: Restaurant[] } }>(`/stores?page=${this.pageFavorites}&per_page=${this.perPageFavorites}&favorites=true`);
    const items: Restaurant[] = res.result.items;
    this.favorites.push(...items);
    if (items.length < this.perPageFavorites) this.moreFavorites = false;
  }

  /**
   * Maneja evento al llegar al final del slider de favoritos y carga más.
   */
  async loadMoreFavorites() {
    if (!this.moreFavorites) return;
    this.isLoading = true;
    this.pageFavorites++;
    await this.getFavorites();
    this.isLoading = false;
  }
  /**
   * Método que se ejecuta al cargar la página.
   * Se utiliza para establecer el foco en el campo de búsqueda.
   */
  async getBanners(reset = false) {
    if (reset) {
      this.pageBanners = 1;
      this.banners = [];
      this.moreBanners = true;
    }

    const response = await this.generalService.get<{ result: { items: Banner[] } }>(`/banners?page=${this.pageBanners}&per_page=${this.perPageBanners}`);
    const items: Banner[] = response.result.items;
    this.banners.push(...items);
    // si vinieron menos de perPage, ya no hay más
    if (items.length < this.perPageBanners) {
      this.moreBanners = false;
    }
  }

  async loadMoreBanners() {    
    if (!this.moreBanners) {
      return;
    }
    this.isLoading = true;
    this.pageBanners++;
    await this.getBanners();
    this.isLoading = false;
  }

  /**
   * Método que se ejecuta al buscar una ubicación.
   * Se utiliza para abrir un modal de búsqueda de ubicación y manejar la selección de la dirección.
   * @param prop - Propiedad que indica el origen de la búsqueda.
   * @param className - Clase CSS opcional para el modal.
   */
  async searchLocation(prop: string, className?: string) {
    try {
      const options = {
        component: SearchLocationComponent,
        cssClass: className ? className : '',
        backdropDismiss: prop == 'select-place' ? true : false,
        componentProps: {
          from: prop,
        },
      };
      this.modalRef = await this.global.createModal(options);
      if (this.modalRef == 'add') {
        this.addAddress();
      } else {        
        this.location = isAddress(this.modalRef) ? this.modalRef : {} as Address;        
        this.storageService.setSession('selected-address', JSON.stringify(this.modalRef));
        this.isLoading = true;
        this.global.showLoader();
        await this.getRestaurants(true);
        this.isLoading = false;
        this.global.hideLoader();
      }
    } catch (e) {
      console.log(e);
    }
  }

  /**
   * Método que se ejecuta al agregar una dirección.
   * Se utiliza para navegar a la página de edición de direcciones.
   * @param val - Dirección a agregar (opcional).
   */
  addAddress() {
    this.router.navigate(['/', 'tabs', 'address', 'edit-address']);
  }

  /**
   * Destruye la suscripción de la rutas
   */
  ngOnDestroy() {
    this.sub.unsubscribe();
    if (this.modalRef && this.modalRef instanceof HTMLIonModalElement) {
      this.modalRef.dismiss();
      this.modalRef = "";
    }
  }

}