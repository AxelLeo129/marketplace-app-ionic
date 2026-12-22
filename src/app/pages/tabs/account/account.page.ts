import { Component, OnDestroy, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { EditProfileComponent } from 'src/app/components/edit-profile/edit-profile.component';
import { Order } from 'src/app/models/order.model';
import { Subscription } from 'rxjs';
import { ProfileService } from 'src/app/services/profile/profile.service';
import { GlobalService } from 'src/app/services/global/global.service';
import { Strings } from 'src/app/enum/strings.enum';
import { GeneralService } from 'src/app/services/general.service';
import { StorageService } from 'src/app/services/storage/storage.service';

/**
 * Componente de perfil de usuario (cuenta).
 * Muestra información personal, historial de órdenes y permite editar perfil o cerrar sesión.
 */
@Component({
  selector: 'app-account',
  templateUrl: './account.page.html',
  styleUrls: ['./account.page.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class AccountPage implements OnInit, OnDestroy {
  profile: any = {};
  isLoading: boolean = false;
  profileSub!: Subscription;
  emptyScreenModel = {
    icon: 'fast-food',
    title: 'No hay pedidos realizados todavía',
    noSpace: true,
  };
  pastOrders: Order[] = [];
  pagePastOrders = 1;
  perPagePastOrders = 10;
  morePastOrders = true;
  pastOrdersLoading = false;
  startDate: string = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
  endDate: string = new Date().toISOString().split('T')[0];   // YYYY-MM-DD
  showDateRangeModal = false;

  constructor(private storageService: StorageService, public global: GlobalService, private profileService: ProfileService, private generalService: GeneralService) { }

  /**
   * Hook de inicialización del componente.
   * Suscribe al perfil y carga los datos iniciales.
   */
  async ngOnInit() {
    this.global.customStatusbar();
    const storageResponse = await this.storageService.getStorage('user');
    const user = JSON.parse(storageResponse.value!);
    this.profile = user;
    this.getData();
  }

  /**
   * Obtiene el historial de órdenes pasadas con paginación.
   * Si `reset` es verdadero, reinicia la lista.
   *
   * @async
   * @param {boolean} reset - Si es true, reinicia la paginación y el array.
   */
  async getPastOrders(reset = false) {
    // Validación de rango de fechas
    const start = new Date(this.startDate);
    const end = new Date(this.endDate);

    if (start > end) {
      this.global.showAlert('La fecha de inicio no puede ser mayor que la fecha final.', 'Error');
      return;
    }

    if (reset) {
      this.pagePastOrders = 1;
      this.pastOrders = [];
      this.morePastOrders = true;
    }

    if (!this.morePastOrders) return;

    this.pastOrdersLoading = true;

    const storageResponse = await this.storageService.getStorage('user');
    const user = JSON.parse(storageResponse.value!);
    const customerId = user._id;

    const params = new URLSearchParams({
      start_date: start.toISOString(),
      end_date: new Date(this.endDate + 'T23:59:59').toISOString(),
      page: this.pagePastOrders.toString(),
      per_page: this.perPagePastOrders.toString(),
    });

    const url = `/orders/customer-history/${customerId}?${params.toString()}`;

    this.generalService.get(url).then((res: any) => {
      const items: Order[] = res.result.items;
      this.pastOrders.push(...items);
      if (items.length < this.perPagePastOrders) {
        this.morePastOrders = false;
      } else {
        this.pagePastOrders++;
      }
    }).finally(() => {
      this.pastOrdersLoading = false;
    });
  }

  selectStartDate(event: CustomEvent) {
    this.startDate = String(event.detail.value ?? '');
  }

  selectEndDate(event: CustomEvent) {
    this.endDate = String(event.detail.value ?? '');
  }


  confirmDateRange() {
    const start = new Date(this.startDate);
    const end = new Date(this.endDate);
    if (start > end) {
      this.global.showAlert('La fecha de inicio no puede ser mayor que la fecha final.', 'Error');
      return;
    }
    this.showDateRangeModal = false;
    this.getPastOrders(true);
  }

  openDateRangeModal() {
    this.showDateRangeModal = true;
  }

  /**
   * Método para cargar los datos iniciales del componente.
   * Llama a `getPastOrders` con reinicio.
   *
   * @async
   */
  async getData() {
    try {
      this.isLoading = true;
      this.getPastOrders(true);
    } catch (e) {
      console.error('Error al cargar los datos:', e);
      this.global.errorToast('Error al cargar los datos');
    } finally {
      this.isLoading = false;
    }
  }

  /**
   * Carga más órdenes si hay disponibles.
   *
   * @param {any} event - Evento de scroll o botón.
   */
  loadMoreOrders(event: any) {
    if (!this.morePastOrders) {
      event.target.complete();
      event.target.disabled = true;
      return;
    }
    this.pagePastOrders++;
    this.getPastOrders();
    event.target.complete();
  }

  /**
   * Abre el modal para editar el perfil del usuario.
   *
   * @async
   */
  async editProfile() {
    const modal = await this.global.createModal({
      component: EditProfileComponent,
      componentProps: { profile: this.profile },
    });
    await modal;
  }

  /**
   * Muestra un mensaje de confirmación para cerrar sesión.
   */
  confirmLogout() {
    this.global.showAlert('¿Deseas cerrar sesión?', 'Confirmar', [
      { text: 'No', role: 'cancel' },
      {
        text: 'Sí',
        handler: () => this.logout(),
      },
    ]);
  }

  /**
   * Cierra la sesión del usuario y navega a la pantalla de login.
   *
   * @async
   */
  async logout() {
    try {
      this.global.showLoader();
      await this.profileService.reset();
      this.global.navigateByUrl(Strings.LOGIN);
    } catch (e) {
      console.error('Error al cerrar sesión:', e);
    } finally {
      this.global.hideLoader();
    }
  }

  /**
   * Hook de destrucción del componente.
   * Cancela suscripciones activas.
   */
  ngOnDestroy() {
    if (this.profileSub) this.profileSub.unsubscribe();
  }
}
