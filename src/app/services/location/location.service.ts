import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LocationAccuracy } from '@awesome-cordova-plugins/location-accuracy/ngx';
import { Capacitor } from '@capacitor/core';
import { Geolocation, PositionOptions } from '@capacitor/geolocation';
import { NativeSettings, AndroidSettings, IOSSettings } from 'capacitor-native-settings';

/**
 * Servicio para obtener la ubicación del dispositivo o una aproximación por IP.
 * Combina geolocalización nativa y basada en IP, manejando permisos y apertura
 * de ajustes en caso de ser necesario.
 *
 * @example
 * // Obtener ubicación con geolocalización nativa si está disponible
 * const pos = await locationService.getCurrentLocation();
 * console.log(pos.coords.latitude, pos.coords.longitude);
 */
@Injectable({
  providedIn: 'root'
})
export class LocationService {

  constructor(private locationAccuracy: LocationAccuracy, private http: HttpClient) { }

  /**
   * Obtiene la ubicación aproximada usando un servicio de IP.
   * @returns Promesa que resuelve con latitud y longitud.
   * @throws Error si la respuesta no contiene coordenadas.
   */
  getApiCurrentLocation(): Promise<{ coords: { latitude: number; longitude: number }}> {
    return new Promise((resolve, reject) => {
      this.http.get('https://ipapi.co/json/').toPromise().then((res: any) => {
        if (res?.latitude && res?.longitude) {
          resolve({coords: { latitude: res.latitude, longitude: res.longitude }});
        } else {
          reject(new Error('Error al obtener la ubicación actual'));
        }
      });
    });
  }

  /**
   * Obtiene la ubicación usando la API de geolocalización del navegador.
   * Si no está disponible, recurre a getApiCurrentLocation().
   * @param options Opciones de geolocalización.
   * @returns Promesa con latitud y longitud.
   */
  getNavigatorLocation(options = {}): Promise<{ coords: { latitude: number; longitude: number }}> {
    return new Promise((resolve, reject) => {
      if (!('geolocation' in navigator)) {
        return resolve(this.getApiCurrentLocation());
      }
      navigator.geolocation.getCurrentPosition(
        ({ coords }) => resolve({
          coords: {
            latitude: coords.latitude,
            longitude: coords.longitude
          }  
        }),
        (err) => reject(err),
        options
      );
    });
  }

  /**
   * Obtiene la ubicación actual del dispositivo.
   * @param {boolean} openSettings - Indica si debe abrir la configuración en caso de error.
   * @returns {Promise<GeolocationPosition | null>} Promesa con la posición o null si falla.
   */
  async getCurrentLocation(openSettings?: boolean) {
    try {
      if (!Capacitor.isPluginAvailable('Geolocation')) {
        return this.getNavigatorLocation();
      }

      const permissionStatus = await Geolocation.checkPermissions();

      if (permissionStatus?.location !== 'granted') {
        const requestStatus = await Geolocation.requestPermissions();
        if (requestStatus.location !== 'granted') {
          if (openSettings) await this.openSettings(true);
          return this.getNavigatorLocation();
        }
      }

      if (Capacitor.getPlatform() === 'android') {
        await this.enableGps();
      }

      const options: PositionOptions = {
        maximumAge: 3000,
        timeout: 10000,
        enableHighAccuracy: true
      };

      return await Geolocation.getCurrentPosition(options);
    } catch (e: any) {
      console.error('Error al obtener la ubicación: ', e.message);
      if (openSettings && e?.message === 'Location services are not enabled') {
        await this.openSettings();
      }
      throw e;
    }
  }

  /**
   * Habilita el GPS en dispositivos Android.
   */
  async enableGps() {
    const canRequest = await this.locationAccuracy.canRequest();
    if (canRequest) {
      await this.locationAccuracy.request(this.locationAccuracy.REQUEST_PRIORITY_HIGH_ACCURACY);
    }
  }

  /**
   * Abre la configuración del dispositivo.
   * @param {boolean} app - Indica si abre la configuración de la aplicación.
   */
  openSettings(app = false) {
    console.log('Abriendo configuración...');
    return NativeSettings.open({
      optionAndroid: app ? AndroidSettings.ApplicationDetails : AndroidSettings.Location,
      optionIOS: app ? IOSSettings.App : IOSSettings.LocationServices
    });
  }

}
