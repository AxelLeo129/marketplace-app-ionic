import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { User } from 'src/app/models/user.model';
import { StorageService } from '../storage/storage.service';
import { GeneralService } from '../general.service';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {

  private _profile = new BehaviorSubject<User | null>(null);

  get profile() {
    return this._profile.asObservable();
  }

  constructor(
    private storageService: StorageService,
    private generalService: GeneralService
  ) { }

  /**
   * Obtiene el perfil del usuario desde el almacenamiento local.
   * @returns {Promise<User | null>} El perfil del usuario o null si no existe.
   */
  async getProfile(): Promise<User | null> {
    try {
      const storageResponse = await this.storageService.getStorage('user');
      const userData = storageResponse?.value ? JSON.parse(storageResponse.value) : null;
      if (userData) {
        const profile = new User(
          userData.email,
          userData.phone,
          userData.name,
          userData.id,
          userData.type,
          userData.status,
          userData.photo
        );
        this._profile.next(profile);
        return profile;
      }
      return null;
    } catch (e) {
      console.error('Error al obtener el perfil:', e);
      return null;
    }
  }

  /**
   * Actualiza el perfil del usuario en el almacenamiento local.
   * @param {User} profile El objeto perfil actualizado.
   * @returns {Promise<User>} El perfil actualizado.
   */
  async updateProfile(profile: User): Promise<User> {
    try {
      if (!profile._id) throw new Error("Debes enviar el id del perfil para actualizar.");
      await this.generalService.put("/users", profile._id, profile);
      const response: any = await this.generalService.get('/users/my-profile');
      if (!response || !response?.result) throw new Error("No se puede obtner la información del perfil");
      this.storageService.setStorage('user', JSON.stringify(response.result));
      this._profile.next(profile);
      return profile;
    } catch (e) {
      console.error('Error al actualizar el perfil:', e);
      throw e;
    }
  }

  /**
   * Reinicia el perfil del usuario.
   */
  reset() {
    this._profile.next(null);
    this.storageService.clearStorage();
    sessionStorage.clear();
  }
}
