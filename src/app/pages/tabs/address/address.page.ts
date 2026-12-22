import { Component, OnDestroy, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Address } from 'src/app/models/address.model';
import { Subscription } from 'rxjs';
import { GlobalService } from 'src/app/services/global/global.service';
import { AddressService } from 'src/app/services/address/address.service';
import { NavigationExtras, Router } from '@angular/router';
import { StorageService } from 'src/app/services/storage/storage.service';
import { User } from 'src/app/models/user.model';

@Component({
  selector: 'app-address',
  templateUrl: './address.page.html',
  styleUrls: ['./address.page.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class AddressPage implements OnInit, OnDestroy {
  
  isLoading: boolean = false;
  addresses: Address[] = [];
  addressesSub!: Subscription;
  model = {
    title: 'No Addresses added yet',
    icon: 'location-outline',
  };

  constructor(
    private global: GlobalService,
    private addressService: AddressService,
    private router: Router,
    private storageService: StorageService
  ) {}

  ngOnInit() {
    this.addressesSub = this.addressService.addresses.subscribe({
      next: (address) => {
        this.addresses = address;
      },
    });
  }

  ionViewDidEnter() {
    console.log('ionViewDidEnter AddressPage');
    this.global.customStatusbar();
    this.getAddresses();
  }

  async getAddresses() {
    try {
      this.isLoading = true;
      this.global.showLoader();
      const userResponse = await this.storageService.getStorage('user');
      const user: User = JSON.parse(userResponse.value ?? "");
      this.addresses = user.addresses ?? [];
      this.isLoading = false;
      this.global.hideLoader();
    } catch (e) {
      console.log(e);
      this.isLoading = false;
      this.global.hideLoader();
      this.global.errorToast();
    }
  }

  getIcon(title: string) {
    return this.global.getIcon(title);
  }

  editAddress(address: Address) {
    console.log(address);
    const navData: NavigationExtras = {
      queryParams: {
        id: address._id
      },
    };
    this.router.navigate([this.router.url, 'edit-address'], navData);
  }

  deleteAddress(address: Address) {
    console.log('address: ', address);
    this.global.showAlert(
      '¿Estás seguro de que deseas eliminar esta dirección?',
      'Confirmar',
      [
        {
          text: 'No',
          role: 'cancel',
          handler: () => {
            console.log('cancel');
            return;
          },
        },
        {
          text: 'Sí',
          handler: async () => {
            this.global.showLoader();
            await this.addressService.deleteAddress(address);
            this.global.hideLoader();
          },
        },
      ]
    );
  }

  ngOnDestroy() {
    if (this.addressesSub) this.addressesSub.unsubscribe();
    this.global.customStatusbar(true);
  }
}
