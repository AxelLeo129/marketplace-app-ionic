import { StorageService } from 'src/app/services/storage/storage.service';
import { Injectable, inject } from "@angular/core";
import { PushNotifications, Token, PushNotificationSchema, ActionPerformed } from '@capacitor/push-notifications';
import { GlobalService } from "./global/global.service";
import { GeneralService } from "./general.service";
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class PushNotificationsService {
    
    private globalService: GlobalService = inject(GlobalService);
    private generalService: GeneralService = inject(GeneralService);
    private storageService: StorageService = inject(StorageService);
    private router: Router = inject(Router);

    constructor() {}

    init() {
        PushNotifications.requestPermissions().then(result => {
            if(result.receive == 'granted') {
                PushNotifications.register();
            } else {
                this.globalService.checkMessageForErrorToast('Error', 'Notificaciones push rechazadas.');
            }
        })
        this.addListener();
    }

    private addListener() {
        PushNotifications.addListener('registration', async (token: Token) => {
            const storageResponse = await this.storageService.getStorage('user');
            const user = JSON.parse(storageResponse.value!);
            await this.generalService.post('/subscribe', { "token": token.value, "user_id": user._id });
        });

        PushNotifications.addListener('registrationError', (error: any) => {
            this.globalService.showToast('Error al registrar notificaciones', 'danger', 'bottom');
        });

        PushNotifications.addListener('pushNotificationReceived', (notification: PushNotificationSchema) => {
            const title = notification.title ?? 'Notificación';
            const body = notification.body ?? '';
            this.globalService.showToast(`${title}: ${body}`, 'success', 'bottom', 3000);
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