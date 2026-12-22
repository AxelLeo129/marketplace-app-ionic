import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Platform } from '@ionic/angular/lazy';
import { GlobalService } from './services/global/global.service';
import { register } from 'swiper/element/bundle';
import {
  PushNotifications,
  Token,
  PushNotificationSchema,
  ActionPerformed
} from '@capacitor/push-notifications';import { GeneralService } from './services/general.service';
import { StorageService } from './services/storage/storage.service';
import { Router } from '@angular/router';
;

register();

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class AppComponent {
  
  constructor(
    private platform: Platform,
    private global: GlobalService,
    private generalService: GeneralService,
    private storageService: StorageService,
    private router:Router
  ) {
    this.initializeApp();
  }

  initializeApp() {
    this.platform.ready().then(() => {
      this.global.customStatusbar(true);
      // SplashScreen.hide();
    });

    PushNotifications.requestPermissions().then(result => {
      if (result.receive === 'granted') {
        PushNotifications.register();
      }
    });
  
    PushNotifications.addListener('registration', async (token: Token) => {
      console.log('Token:', token.value);
      const isLoggedIn = await this.global.isLoggedIn();
      if(isLoggedIn) {
        const storageResponse = await this.storageService.getStorage('user');
        const user = JSON.parse(storageResponse.value!);
        await this.generalService.post('/subscribe', { "token": token.value, "user_id": user._id });
      } else {
        this.storageService.setStorage('fcm-token', token.value);
      }
    });
  
    PushNotifications.addListener('registrationError', err => {
      console.error('Error registro push:', err);
    });
  
    PushNotifications.addListener('pushNotificationReceived', (notification: PushNotificationSchema) => {
      const currentRoute = this.router.url;

      if (currentRoute === '/tabs/home') {
        console.log('🟢 Estamos en Home → refrescar órdenes');
        // Llama la función que recarga la lista
        this.global.emitEvent('refreshOrdersList', {});
      } else if (currentRoute.startsWith('/tabs/orders')) {
        const orderId = currentRoute.split('/').pop();
        console.log('🟠 Estamos en OrderDetail → refrescar orden:', orderId);
    
        // Llama la función que recarga la orden
        this.global.emitEvent('refreshOrderDetail', { orderId });
      } else {
        console.log('🔵 Estamos en otra página, no hacemos nada');
      }

      const title = notification.title ?? 'Notificación';
      const body = notification.body ?? '';
      this.global.showToast(`${title}: ${body}`, 'success', 'bottom', 3500);
  });
  
    PushNotifications.addListener('pushNotificationActionPerformed',
      (notification: ActionPerformed) => {
        console.log('Notificación clicada:', notification);
  
        const data = notification.notification.data;
  
        if (data && data.notification_event) {

          if(data.notification_event === 'orders')
          // Navegar a la pantalla especificada
          this.router.navigate(['/', 'tabs', 'orders', data.order_id]);
        }
      }
    );
  }
}
