import { Component, ChangeDetectionStrategy } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { NavController } from '@ionic/angular/lazy';
import { GlobalService } from 'src/app/services/global/global.service';
import { Address } from 'src/app/models/address.model';
import { StorageService } from 'src/app/services/storage/storage.service';
import { GeneralService } from 'src/app/services/general.service';
import { LocationService } from 'src/app/services/location/location.service';
import { User } from 'src/app/models/user.model';
import { ActivatedRoute } from '@angular/router';

/**
 * Página para editar o agregar una dirección de usuario.
 * Gestiona el formulario de dirección, obtiene la ubicación actual y
 * realiza llamadas a la API para crear o actualizar la dirección.
 *
 * @example
 * // Inicializar el formulario en el constructor y gestionar envío
 * constructor(...) {
 *   this.initForm();
 * }
 */
@Component({
  selector: 'app-edit-address',
  templateUrl: './edit-address.page.html',
  styleUrls: ['./edit-address.page.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class EditAddressPage {

  form!: FormGroup;
  update: boolean = false;
  id: any;
  isLoading: boolean = true;
  from!: string;
  check: boolean = false;

  /**
   * @param navCtrl Controlador de navegación de Ionic.
   * @param global Servicio global para loaders y toasts.
   * @param storageService Servicio para almacenamiento local.
   * @param generalService Cliente HTTP genérico para llamadas API.
   * @param locationService Servicio para obtener ubicación.
   */
  constructor(private route: ActivatedRoute, private navCtrl: NavController, private global: GlobalService, private storageService: StorageService, private generalService: GeneralService, private locationService: LocationService) {
    this.route.queryParams.subscribe(params => {
      this.id = params['id'];
      this.getAddress(this.id);
    });
  }

  async getAddress(id: any) {
    let address = {} as Address;
    if(this.id) {
      const userResponse = await this.storageService.getStorage('user');
      const user: User = JSON.parse(userResponse.value ?? "");
      const foundAddress = user.addresses?.find(a => a._id == id);
      address = foundAddress ?? {} as Address;
    }
    this.initForm(address);
  }

  /**
   * Inicializa el formulario con campos y validaciones.
   * Configura:
   * - references: referencias (requerido)
   * - city: ciudad (requerido)
   * - description: descripción (requerido)
   * - exactAddress: dirección exacta (requerido)
   */ 
  initForm(address?: Address) {
    this.form = new FormGroup({
      references: new FormControl(address?.references ?? "", { validators: [Validators.required] }),
      city: new FormControl(address?.city ?? "", { validators: [Validators.required] }),
      description: new FormControl(address?.description ?? "", { validators: [Validators.required] }),
      exactAddress: new FormControl(address?.exactAddress ?? "", { validators: [Validators.required] }),
    });
    this.isLoading = false;
  }

  /**
   * Maneja el envío del formulario:
   * - Muestra loader.
   * - Obtiene ubicación actual.
   * - Crea o actualiza la dirección vía API.
   * - Actualiza perfil en almacenamiento local.
   * - Navega hacia atrás al finalizar.
   *
   * @returns {Promise<void>} Promesa que se resuelve tras completar la operación.
   */
  async onSubmit() {
    try {
      this.global.showLoader();
      const position = await this.locationService.getCurrentLocation();
      const { latitude, longitude } = position?.coords!;
      const data: Address = {
        description: this.form.value.description,
        references: this.form.value.references,
        city: this.form.value.city,
        exactAddress: this.form.value.exactAddress,
        latitud: latitude,
        longitud: longitude,
      };
      if (!this.id) {
        await this.generalService.post('/auth/address-information', {
          "latitud": data?.latitud,
          "longitud": data?.longitud,
          "exactAddress": data?.exactAddress,
          "references": data?.references,
          "city": data?.city,
          "description": data?.description,
        });
        const storageResponse = await this.storageService.getStorage('user');
        const user = JSON.parse(storageResponse.value!);

        if (user?.onboarding.step == 1) {
          await this.generalService.patch('/users/onboarding/NEXT', { "step": "CONFIRM_AND_FINALIZE" });
        }
      } else {
        await this.generalService.put('/auth/address-information', this.id, {
          "latitud": data?.latitud,
          "longitud": data?.longitud,
          "exactAddress": data?.exactAddress,
          "references": data?.references,
          "city": data?.city,
          "description": data?.description,
        });
      }
      const response: any = await this.generalService.get('/users/my-profile');
      console.log(response)
      if (response && response?.result) {
        this.storageService.setStorage('user', JSON.stringify(response.result));
      }
      this.check = true;
      this.global.hideLoader();
      this.navCtrl.back();
    } catch (e) {
      console.log(e);
      this.global.hideLoader();
      this.global.errorToast();
    }
  }

}