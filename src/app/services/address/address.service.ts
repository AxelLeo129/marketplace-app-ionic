import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Address } from 'src/app/models/address.model';
import { ApiService } from '../api/api.service';
import { StorageService } from '../storage/storage.service';

@Injectable({
  providedIn: 'root'
})
export class AddressService {

  private _addresses = new BehaviorSubject<Address[]>([]);
  private _addressChange = new BehaviorSubject<Address | null>(null);

  /**
   * Obtiene un observable de la lista de direcciones.
   * @returns {Observable<Address[]>} Observable de direcciones.
   */
  get addresses(): Observable<Address[]> {
    return this._addresses.asObservable();
  }

  /**
   * Obtiene un observable del cambio de dirección.
   * @returns {Observable<Address | null>} Observable del cambio de dirección.
   */
  get addressChange(): Observable<Address | null> {
    return this._addressChange.asObservable();
  }

  /**
   * Constructor del servicio de direcciones.
   * @param {StorageService} storageservice - Servicio de almacenamiento.
   */
  constructor(private storageservice: StorageService) { }

  /**
   * Obtiene todas las direcciones desde el API.
   * @param {number} [limits] - Número máximo de direcciones a obtener.
   * @returns {Promise<Address[]>} Promesa con la lista de direcciones.
   */
  async getAddresses(limits?: number): Promise<Address[]> {
    try {

      const storageResponse = await this.storageservice.getStorage('user');
      const user = storageResponse?.value || null;
      if (user) {
        let addresses: Address[] = JSON.parse(user).addresses || [];

        // Si hay límite, cortar la lista
        if (limits) {
          addresses = addresses.slice(0, limits);
        }

        // Actualizar el observable
        this._addresses.next(addresses);
        return addresses;
      }
      else throw new Error('No se encontró el usuario en el almacenamiento.');
    } catch (e) {
      console.error('Error al obtener direcciones:', e);
      throw e;
    }
  }

  /**
   * Agrega una nueva dirección a la lista.
   * @param {any} param - Parámetros de la nueva dirección.
   * @returns {Promise<Address | null>} Promesa con la dirección agregada o null si falla.
   */
  async addAddress(param: any): Promise<Address | null> {
    try {
      const currentAddresses = this._addresses.value;

      // Crear una nueva dirección con la estructura actualizada
      const address = new Address(
        param.latitud,
        param.longitud,
        param.exactAddress,
        param.references,
        param.city,
        param.description,
        param._id || Date.now().toString() // Generar un ID si no está presente
      );

      // Agregar a la lista actual y actualizar el observable
      currentAddresses.push(address);
      this._addresses.next(currentAddresses);
      this._addressChange.next(address);

      return address;
    } catch (e) {
      console.error('Error al agregar dirección:', e);
      throw e;
    }
  }

  /**
   * Actualiza una dirección existente.
   * @param {string} id - ID de la dirección a actualizar.
   * @param {any} param - Parámetros actualizados de la dirección.
   * @returns {Promise<Address | null>} Promesa con la dirección actualizada o null si no se encuentra.
   */
  async updateAddress(id: string, param: any): Promise<Address | null> {
    try {
      const currentAddresses = this._addresses.value;
      const index = currentAddresses.findIndex(x => x._id == id);

      if (index !== -1) {
        // Crear la dirección actualizada
        const updatedAddress = new Address(
          param.latitud,
          param.longitud,
          param.exactAddress,
          param.references,
          param.city,
          param.description,
          id
        );

        // Actualizar la lista y el observable
        currentAddresses[index] = updatedAddress;
        this._addresses.next(currentAddresses);
        this._addressChange.next(updatedAddress);

        return updatedAddress;
      }

      return null;
    } catch (e) {
      console.error('Error al actualizar dirección:', e);
      throw e;
    }
  }

  /**
   * Elimina una dirección de la lista.
   * @param {Address} param - Dirección a eliminar.
   * @returns {Promise<Address[]>} Promesa con la lista de direcciones actualizada.
   */
  async deleteAddress(param: Address): Promise<Address[]> {
    try {
      let currentAddresses = this._addresses.value;

      // Filtrar para eliminar la dirección por ID
      currentAddresses = currentAddresses.filter(x => x._id !== param._id);
      this._addresses.next(currentAddresses);

      return currentAddresses;
    } catch (e) {
      console.error('Error al eliminar dirección:', e);
      throw e;
    }
  }

  /**
   * Cambia la dirección activa.
   * @param {Address} address - Dirección a establecer como activa.
   */
  changeAddress(address: Address) {
    this._addressChange.next(address);
  }

  /**
   * Verifica si una dirección ya existe en la lista.
   * @param {Address} location - Dirección a verificar.
   * @returns {Promise<Address | null>} Promesa con la dirección encontrada o null si no existe.
   */
  async checkExistAddress(location: Address): Promise<Address | null> {
    try {
      const storageResponse = await this.storageservice.getStorage('user');
      const user = storageResponse?.value || null;
      if (user) {
        let addresses: Address[] = JSON.parse(user).addresses || [];

        // Buscar una dirección existente con la misma latitud y longitud
        const existingAddress = addresses.find(
          (address) => address.latitud == location.latitud && address.longitud == location.longitud
        );

        if (existingAddress) {
          this.changeAddress(existingAddress);
          return existingAddress;
        }

        this.changeAddress(location);
        return location;
      } else throw new Error('No se encontró el usuario en el almacenamiento.');
    } catch (e) {
      console.error('Error al verificar dirección existente:', e);
      throw e;
    }
  }

  /**
   * Reinicia la lista de direcciones.
   */
  reset() {
    console.log('Reiniciando direcciones');
    this._addresses.next([]);
  }
}
