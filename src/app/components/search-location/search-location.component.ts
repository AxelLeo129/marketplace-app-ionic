import { Component, Input, OnDestroy, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Subscription } from 'rxjs';
import { Restaurant } from 'src/app/interfaces/restaurant.interface';
import { Address } from 'src/app/models/address.model';
import { AddressService } from 'src/app/services/address/address.service';
import { GeneralService } from 'src/app/services/general.service';
import { GlobalService } from 'src/app/services/global/global.service';
import { GoogleMapsService } from 'src/app/services/google-maps/google-maps.service';
import { LocationService } from 'src/app/services/location/location.service';
import { StorageService } from 'src/app/services/storage/storage.service';

@Component({
  selector: 'app-search-location',
  templateUrl: './search-location.component.html',
  styleUrls: ['./search-location.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class SearchLocationComponent implements OnInit, OnDestroy {
  query!: string;
  places: Address[] = [];
  placeSub!: Subscription;
  @Input() from?: string;
  savedPlaces: Address[] = [];
  addressSub!: Subscription;
  public store = {} as Restaurant;

  constructor(
    private global: GlobalService,
    private maps: GoogleMapsService,
    private locationService: LocationService,
    private addressService: AddressService,
    private storageService: StorageService,
    private generalService: GeneralService
  ) { }

  ngOnInit() {
    this.placeSub = this.maps.places.subscribe({
      next: (places) => {
        this.places = places;
      },
    });
    if (this.from) {
      this.getSavedPlaces();
      this.getStoreLocation();
    }
  }

  async getStoreLocation() {
    const storeIdResponse = await this.storageService.getStorage('store_id');
    if (storeIdResponse.value) {
      const storeResponse: any = await this.generalService.get(`/stores/${storeIdResponse.value}`);
      this.store = storeResponse.result;
    }

  }

  async getSavedPlaces() {
    this.global.showLoader();
    this.addressSub = this.addressService.addresses.subscribe({
      next: (addresses) => {
        this.savedPlaces = addresses;
      },
    });
    if (this.from == 'home') await this.addressService.getAddresses(2);
    else await this.addressService.getAddresses();
    this.global.hideLoader();
  }

  selectStore() {
    this.dismiss('storeId');
  }

  selectSavedPlace(place: Address) {
    this.dismiss(place);
  }

  async onSearchChange(event: any) {
    this.global.showLoader();
    this.query = event.detail.value;
    if (this.query.length > 0) await this.maps.getPlaces(this.query);
    this.global.hideLoader();
  }

  dismiss(val?: any) {
    this.global.modalDismiss(val);
  }

  async choosePlace(place: Address) {
    this.global.showLoader();
    const googleMaps: any = await this.maps.loadGoogleMaps();
    let latLng: any = await this.maps.geoCode(place.exactAddress, googleMaps);
    place.latitud = latLng.lat;
    place.longitud = latLng.lng;
    if (this.from) {
      const savedPlace = await this.savedPlaces.find(
        (x) => x.latitud == place.latitud && x.longitud == place.longitud
      );
      if (savedPlace?.latitud) place = savedPlace;
    }
    this.global.hideLoader();
    this.dismiss(place);
  }

  async getCurrentPosition() {
    try {
      this.global.showLoader();
      const position = await this.locationService.getCurrentLocation(true);

      // Si no se obtiene la posición, retornar
      if (!position) {
        this.global.hideLoader();
        this.global.errorToast('No se pudo obtener la ubicación actual', 5000);
        return;
      };

      const { latitude, longitude } = position.coords;
      const result = await this.maps.getAddress(latitude, longitude);

      // Crear la dirección con la nueva estructura
      const place = {
        latitud: latitude,
        longitud: longitude,
        exactAddress: result.formatted_address,
        references: '',
        city: result.address_components[0].short_name,
        description: result.address_components[1]?.short_name || 'Sin descripción'
      };

      await this.generalService.post('/auth/address-information', {
        "latitud": place.latitud.toString(),
        "longitud": place.longitud.toString(),
        "exactAddress": place.exactAddress,
        "references": place.references,
        "city": place.city,
        "description": place.description,
      });
      const storageResponse = await this.storageService.getStorage('user');
      const user = JSON.parse(storageResponse.value!);

      if (user?.onboarding.step == 1) {
        await this.generalService.patch('/users/onboarding/NEXT', { "step": "CONFIRM_AND_FINALIZE" });
      }
      const response: any = await this.generalService.get('/users/my-profile');
      if (response && response?.result) {
        this.storageService.setStorage('user', JSON.stringify(response.result));
      }

      this.global.hideLoader();
      this.dismiss(place);
    } catch (e) {
      console.error('Error al obtener la ubicación actual: ', e);
      this.global.hideLoader();
      this.global.errorToast('Verifica si el GPS está habilitado y la aplicación tiene permisos', 5000);
    }
  }


  ngOnDestroy() {
    if (this.placeSub) this.placeSub.unsubscribe();
    if (this.addressSub) this.addressSub.unsubscribe();
  }
}
