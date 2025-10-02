import { HttpClient } from '@angular/common/http';
import { Injectable, NgZone } from '@angular/core';
import { environment } from 'src/environments/environment';
import { map } from 'rxjs/operators';
import { BehaviorSubject } from 'rxjs';
import { Address } from 'src/app/models/address.model';

@Injectable({
  providedIn: 'root'
})
export class GoogleMapsService {

  googleMaps: any;
  private _places = new BehaviorSubject<any[]>([]);
  private _markerChange = new BehaviorSubject<any>({});

  get places() {
    return this._places.asObservable();
  }

  get markerChange() {
    return this._markerChange.asObservable();
  }

  constructor(private http: HttpClient, private zone: NgZone) { }

  loadGoogleMaps(): Promise<any> {
    const win = window as any;
    const gModule = win.google;
    if (gModule && gModule.maps) {
      return Promise.resolve(gModule.maps);
    }
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://maps.googleapis.com/maps/api/js?key=' + environment.googleMapsApiKey + '&libraries=places&callback=Function.prototype';
      script.async = true;
      script.defer = true;
      document.body.appendChild(script);
      script.onload = () => {
        const loadedGoogleModule = win.google;
        if (loadedGoogleModule && loadedGoogleModule.maps) {
          resolve(loadedGoogleModule.maps);
        } else {
          reject('Google Map SDK is not Available');
        }
      };
    });
  }

  /**
   * Obtiene la dirección a partir de latitud y longitud.
   * @param {number} lat - Latitud de la ubicación.
   * @param {number} lng - Longitud de la ubicación.
   * @returns {Promise<any>} Promesa con la dirección formateada.
   */
  getAddress(lat: number, lng: number): Promise<any> {
    return this.http.get<any>(
      `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${environment.googleMapsApiKey}`
    ).pipe(
      map(geoData => {
        if (!geoData || !geoData.results || geoData.results.length === 0) throw new Error('No se encontraron resultados');
        return geoData.results[0];
      })
    ).toPromise();
  }

  /**
   * Obtiene predicciones de lugares a partir de un texto de búsqueda.
   * @param {string} query - Texto para buscar lugares.
   */
  async getPlaces(query: string) {
    try {
      if (!this.googleMaps) {
        this.googleMaps = await this.loadGoogleMaps();
      }

      const googleMaps: any = this.googleMaps;
      const service = new googleMaps.places.AutocompleteService();
      service.getPlacePredictions({ input: query }, async (predictions: any[]) => {
        const autoCompleteItems: Address[] = []
        predictions.forEach(async (prediction) => {
          autoCompleteItems.push({
            latitud: 0,
            longitud: 0,
            exactAddress: prediction.description,
            references: '', // Campo vacío ya que no se obtiene desde Google Maps
            city: prediction.structured_formatting.main_text,
            description: prediction.structured_formatting.secondary_text || 'Sin descripción',
          });
        });
        this.zone.run(() => {
          this._places.next(autoCompleteItems);
        });
      });
    } catch (e) {
      console.error('Error al obtener lugares: ', e);
    }
  }

  geoCode(address: string, googleMaps: any) {
    let latlng = { lat: '', lng: '' };
    return new Promise((resolve, reject) => {
      let geocoder = new googleMaps.Geocoder();
      geocoder.geocode({ 'address': address }, (results: any) => {
        console.log('results: ', results);
        latlng.lat = results[0].geometry.location.lat();
        latlng.lng = results[0].geometry.location.lng();
        resolve(latlng);
      });
    });
  }

  changeMarkerInMap(location: any) {
    this._markerChange.next(location);
  }

}
