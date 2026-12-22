import { ChangeDetectorRef, Component, OnDestroy, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NavController } from '@ionic/angular/lazy';
import { Strings } from 'src/app/enum/strings.enum';
import { Order } from 'src/app/models/order.model';
import { GeneralService } from 'src/app/services/general.service';
import { GlobalService } from 'src/app/services/global/global.service';

@Component({
  selector: 'app-order-detail',
  templateUrl: './order-detail.page.html',
  styleUrls: ['./order-detail.page.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class OrderDetailPage implements OnInit, OnDestroy {

  id: any;
  order = {} as Order;
  stat?: string;
  interval: any;
  currency = Strings.CURRENCY;
  phone: string = '';
  shippingCost: number = 0;
  rating: number = 0;
  comment: string = '';

  constructor(
    private generalService: GeneralService, 
    private navCtrl: NavController, 
    private route: ActivatedRoute, 
    private global: GlobalService,
    private cdr: ChangeDetectorRef
  ) { }

  async ngOnInit() {
    await this.initPage();
    this.global.onEvent('refreshOrderDetail', async (data) => {
      if (data.orderId === this.id) {
        await this.initPage();
      }
    });
  }

  initPage = async () => {
    this.global.customStatusbar(true);
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.navCtrl.back();
      return;
    }
    this.id = id;
    this.global.showLoader();
    this.getOrder();
    this.getPhone();
    this.getShippingCost();        
  }

  /**
   * Envía la calificación y comentario del usuario para la orden actual.
   * Valida que la calificación sea mayor o igual a 1 antes de enviar.
   */
  async submitRating() {
    if (!this.rating || this.rating < 1) {
      this.global.errorToast('Por favor, selecciona una calificación.');
      return;
    }

    const payload = {
      rating: this.rating,
      comment: this.comment,
      store_id: this.order.store._id,
      order_id: this.order._id,
    };

    try {
      this.global.showLoader();
      await this.generalService.post('/rating', payload);
      this.global.showToast('¡Gracias por calificar tu orden!', 'success', 'bottom', 3000);
    } catch (e) {
      console.error(e);
      this.global.errorToast('Ocurrió un error al enviar tu calificación.');
    } finally {
      this.global.hideLoader();
    }
  }

  /**
   * Obtiene el costo de envío desde la configuración global.
   */
  getShippingCost(): void {
    this.generalService.get('/config/shipping_cost').then((res: any) => {
      this.shippingCost = res.result?.value || 0;
    });
  }

  getPhone() {
    try {
      this.generalService.get('/config/contact_phone').then((res: any) => {
        this.phone = res.result.value;
        this.global.hideLoader();
      });
    } catch (e) {
      console.log(e);
      this.global.hideLoader();
      this.global.checkMessageForErrorToast(e);
    }
  }

  openSupportChat() {
    const text = `Hola, necesito soporte de mi orden #${this.order.order_number}`;
    const url = `https://api.whatsapp.com/send?phone=${this.phone}&text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  }

  getOrder() {
    try {
      this.generalService.get('/orders/' + this.id).then((res: any) => {
        this.order = res.result;
        this.stat = this.order.status;
        this.global.hideLoader();
        this.cdr.detectChanges();
      });
    } catch (e) {
      console.log(e);
      this.global.hideLoader();
      this.global.checkMessageForErrorToast(e);
    }
  }

  async changeStatus(status: string) {
    try {
      this.global.showLoader();
      // const order = {...this.order, status};
      // console.log(order);
      //await this.orderService.updateOrder(this.order!, { status: status });
      this.global.hideLoader();
    } catch (e) {
      console.log(e);
      this.global.hideLoader();
      this.global.errorToast();
    }
  }

  getBgColor(status: string) {
    switch (status) {
      case 'Delivered':
        return 'var(--ion-color-success)';
      case 'Cancelled':
        return 'var(--ion-color-danger)';
      case 'Rejected':
        return 'var(--ion-color-danger)';
      default:
        return '';
      // case 'Created' || 'Accepted' || 'Ongoing': return 'var(--ion-color-secondary)';
      // case 'Accepted': return 'var(--ion-color-secondary)';
    }
  }

  // async supportActionSheet() {
  //   const actionSheet = await this.global.showActionSheet(
  //     [
  //       {
  //         text: 'Chat',
  //         icon: 'chatbubble',
  //         handler: () => {
  //           console.log('chat clicked');
  //         },
  //       },
  //       {
  //         text: 'Call',
  //         icon: 'call',
  //         handler: () => {
  //           console.log('Call clicked');
  //           // this.call()
  //         },
  //       },
  //       {
  //         text: 'Favorite',
  //         icon: 'heart',
  //         handler: () => {
  //           console.log('Favorite clicked');
  //         },
  //       },
  //       {
  //         text: 'Cancel',
  //         icon: 'close',
  //         role: 'cancel',
  //         handler: () => {
  //           console.log('Cancel clicked');
  //         },
  //       },
  //     ],
  //   );
  // }

  call(number: any) {
    this.global
      .call(number)
      .then(() => { })
      .catch((e) => console.log(e));
  }

  checkClass() {
    if (
      this.order?.status == 'Delivered' ||
      this.order?.status == 'Rejected' ||
      this.order?.status == 'Cancelled'
    )
      return 'ion-no-border';
    else return '';
  }

  // UnsubcribeProfile() {
  //   if(this.riderSub) this.riderSub.unsubscribe();
  // }

  ngOnDestroy() {
    this.global.customStatusbar(true);
    // if(this.orderSub) this.orderSub.unsubscribe();
    // this.UnsubcribeProfile();
  }
}
