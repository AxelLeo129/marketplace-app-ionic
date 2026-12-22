import { GlobalService } from 'src/app/services/global/global.service';
import { ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { IonContent, IonModal, NavController } from '@ionic/angular/lazy';
import { Address } from 'src/app/models/address.model';
import { TemporalCart } from 'src/app/interfaces/cart.interface';
import { NavigationEnd, NavigationExtras, Router } from '@angular/router';
import { CartService } from 'src/app/services/cart/cart.service';
import { SearchLocationComponent } from 'src/app/components/search-location/search-location.component';
import { Coupon } from 'src/app/interfaces/coupon.interface';
import { Strings } from 'src/app/enum/strings.enum';
import { StorageService } from 'src/app/services/storage/storage.service';
import { GeneralService } from 'src/app/services/general.service';
import { Restaurant } from 'src/app/interfaces/restaurant.interface';
import { filter, Subscription } from 'rxjs';
import { cloneDeep } from 'lodash';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.page.html',
  styleUrls: ['./cart.page.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class CartPage implements OnInit, OnDestroy {

  @ViewChild(IonContent, { static: false }) content!: IonContent;
  @ViewChild('coupon_modal') modal!: IonModal;
  currency = Strings.CURRENCY;
  urlCheck: any;
  model = {} as (TemporalCart | null);
  instruction: any;
  location = {} as (Address | null);
  applyCoupon: boolean = false;
  selectedCoupon?: Coupon | null;
  restaurant = {} as Restaurant | null;
  total: number = 0;
  shippingCost: number = 0;
  private routeSub!: Subscription;

  constructor(
    private cdRef: ChangeDetectorRef,
    private navCtrl: NavController,
    private router: Router,
    private global: GlobalService,
    private cartService: CartService,
    private storageService: StorageService,
    private generalService: GeneralService
  ) { }

  async ngOnInit() {

    this.routeSub = this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(async (event: NavigationEnd) => {
        if (event.urlAfterRedirects.startsWith('/tabs/cart')) {
          await this.getData();
        }
      });

    await this.getShippingCost();
  }

  /**
   * Hook de destrucción. Elimina la suscripción a eventos de ruta.
   */
  ngOnDestroy() {
    this.routeSub?.unsubscribe();
  }

  async getShippingCost(): Promise<void> {
    const response = await this.generalService.get<{ result: { value: number } }>('/config/shipping_cost')
    this.shippingCost = response.result?.value || 0;
    // .then((res: any) => {
    //   this.shippingCost = res.result?.value || 0;
    // });
  }

  /**
   * Calcula el total base (sin envío ni descuentos) del carrito.
   * @param cart Lista de productos en el carrito
   * @returns Total en número
   */
  calculateBaseTotal(cart: any[]): number {
    let total = 0;

    for (const item of cart) {
      total += item.price * item.quantity;
    }

    return parseFloat(total.toFixed(2));
  }

  /**
   * Obtiene los datos actuales del carrito, dirección y restaurante asociado.
   */
  async getData() {

    const addressResponse = this.storageService.getSession("selected-address");
    const storeResponse = await this.storageService.getStorage("store_id");
    console.log(storeResponse)

    if (addressResponse) {
      this.location = JSON.parse(addressResponse) as Address;
    } else {
      this.location = {} as Address;
    }

    // Ahora sí es seguro acceder a getItems()
    this.model = {
      cart: await this.cartService.getItems(),
      coupon_code: '',
      address: this.location._id || '',
      store: '',
      order_type: 'delivery'
    };

    console.log('Cart model:', this.model);

    this.total = this.calculateBaseTotal(this.model.cart);

    const storeId = storeResponse.value!;
    if (storeId) {
      const response = await this.generalService.get<{ result: Restaurant }>(`/stores/${storeId}`);
      this.restaurant = response.result;
      this.model!.store = storeId;
      this.cdRef.detectChanges();
      // this.generalService.get(`/stores/${storeId}`).then((res: any) => {
      //   this.restaurant = res.result;
      //   this.model!.store = storeId;
      //   this.cdRef.detectChanges();
      // });
    } else this.cdRef.detectChanges();
  }

  /**
   * Incrementa la cantidad del producto indicado.
   * @param index Índice del producto en el array del carrito
   */
  quantityPlus(index: number) {
    const item = this.model?.cart[index];
    if (!item) return;

    item.quantity += 1;
    this.cartService.updateItemQuantity(item.product_id, item.quantity);
    this.total = this.calculateBaseTotal(this.model!.cart);
  }

  /**
   * Calcula el descuento a aplicar basado en el cupón seleccionado.
   * @returns Valor del descuento
   */
  getDiscount(): number {
    if (!this.selectedCoupon || !this.selectedCoupon.value) return 0;

    if (this.selectedCoupon.type === 'percentage') {
      return this.total * (this.selectedCoupon.value / 100);
    }

    return this.selectedCoupon.value;
  }

  /**
   * Disminuye la cantidad de un producto o lo elimina si llega a 1 y el usuario lo confirma.
   * @param index Índice del producto en el carrito
   */
  quantityMinus(index: number) {
    const item = this.model?.cart[index];
    if (!item) return;

    if (item.quantity === 1) {
      this.global.showAlert(
        '¿Desea eliminar este producto del carrito?',
        'Confirmar eliminación',
        [
          {
            text: 'Cancelar',
            role: 'cancel',
          },
          {
            text: 'Eliminar',
            handler: () => {
              this.cartService.removeItem(item.product_id);
              this.model!.cart.splice(index, 1);
              this.total = this.calculateBaseTotal(this.model!.cart);
              if(this.model?.cart.every(p => p.quantity === 0)) {
                this.restaurant = null;
                this.cartService.clearCart();
              }
            },
          },
        ]
      );
    } else {
      item.quantity -= 1;
      this.cartService.updateItemQuantity(item.product_id, item.quantity);
      this.total = this.calculateBaseTotal(this.model!.cart);
    }
  }

  /**
   * Navega a la pantalla de edición/agregado de dirección.
   * @param location Dirección opcional para pasar como parámetro
   */
  addAddress(location?: any) {
    let url: any;
    let navData!: NavigationExtras;
    if (location) {
      location.from = 'cart';
      navData = {
        queryParams: {
          data: JSON.stringify(location),
        },
      };
    }
    if (this.urlCheck == 'tabs') url = ['/', 'tabs', 'address', 'edit-address'];
    else url = [this.router.url, 'address', 'edit-address'];
    this.router.navigate(url, navData);
  }

  /**
   * Abre el modal de búsqueda de dirección y actualiza la dirección seleccionada.
   */
  async changeAddress() {
    try {
      const options = {
        component: SearchLocationComponent,
        componentProps: {
          from: 'cart',
        },
        breakpoints: [0, 0.5, 0.8],
        initialBreakpoint: 0.8,
      };
      const address = await this.global.createModal(options);
      if (address) {
        if (address == 'add') this.addAddress();
        if (address == 'storeId' && this.location) {
          this.location.exactAddress = this.restaurant?.address ?? '';
          this.model!.order_type = 'pickup';
        }
        else {
          this.location = address as Address;
          this.model!.address = this.location._id || '';
          this.model!.order_type = 'delivery';
          this.storageService.setSession('selected-address', JSON.stringify(this.location));
        }
      }
    } catch (e) {
      console.log(e);
    }
  }

  removeExtraFields(obj: any): any {
    if (Array.isArray(obj)) {
      // Filtrar elementos con quantity !== 0 y aplicar la función recursivamente
      return obj
        .map(item => this.removeExtraFields(item))
        .filter(item => !(item && item.quantity === 0));
    } else if (typeof obj === 'object' && obj !== null) {
      // Eliminar name y price
      delete obj.name;
      delete obj.price;
      delete obj.limit;
      delete obj.required;

      // Recorrer y limpiar recursivamente
      for (const key in obj) {
        if (obj.hasOwnProperty(key)) {
          obj[key] = this.removeExtraFields(obj[key]);
        }
      }

      return obj;
    }

    return obj;
  }

  /**
   * Muestra confirmación y realiza el pedido si el usuario acepta.
   */
  async makePayment() {
    this.global.showAlert(
      '¿Desea continuar con el perdido?',
      'Realizar pedido',
      [
        {
          text: 'Cancelar',
          role: 'cancel',
        },
        {
          text: 'Aceptar',
          handler: () => {
            this.global.showLoader();
            this.model!.coupon_code = this.selectedCoupon?.max_discount ? this.selectedCoupon?.code : '';
            let modelToSave = cloneDeep(this.model) as any;
            modelToSave.cart = this.removeExtraFields(cloneDeep(modelToSave?.cart));
            this.generalService.post('/orders', modelToSave).then((res: any) => {
              if (res.code === 201) {
                this.cartService.clearCart();
                this.restaurant = null;                                
                this.global.showAlert('Pedido realizado con éxito', 'Gracias por su pedido');
                this.navCtrl.navigateRoot(['/', 'tabs', 'home']);
              } else {
                this.global.showAlert(res.message || 'Error al realizar el pedido');
              }
            }).catch((error) => {
              console.log('Error al realizar el pedido:', error);
              this.global.showAlert('Error al realizar el pedido', 'Inténtalo de nuevo más tarde');
            }).finally(() => {
              this.global.hideLoader();
            });
          },
        },
      ]
    );
  }

  /**
   * Hace scroll hacia el final del contenido.
   */
  scrollToBottom() {
    this.content.scrollToBottom(500);
  }

  /**
   * Cierra el modal y guarda el cupón seleccionado.
   * @param coupon Cupón a aplicar
   */
  closeCouponModal(coupon: Coupon) {
    console.log('coupon data: ', coupon);
    if (coupon) {
      this.selectedCoupon = coupon;
      // this.model.coupon = coupon;
      //this.model!.grandTotal! -= this.selectedCoupon?.saved!;
    }
    this.modal.dismiss();
  }

  /**
   * Elimina el cupón seleccionado actualmente.
   */
  removeCoupon() {
    //this.model!.grandTotal! += this.selectedCoupon?.saved!;
    this.selectedCoupon = null;
  }

}