import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

/**
 * Servicio para manejar el almacenamiento de datos de la aplicación.
 * Proporciona métodos para operar sobre almacenamiento persistente (Capacitor Preferences)
 * y almacenamiento de sesión (sessionStorage).
 *
 * @example
 * // Almacenar un valor persistente
 * storageService.setStorage('usuario', 'Axel');
 *
 * @example
 * // Recuperar un valor persistente
 * const result = await storageService.getStorage('usuario');
 * console.log(result.value);
 */
@Injectable({
  providedIn: 'root'
})
export class StorageService {

  /**
   * Almacena un par clave-valor en el almacenamiento persistente.
   *
   * @param key - Clave bajo la cual se guardará el valor.
   * @param value - Valor a almacenar.
   * @returns Promesa que se resuelve cuando la operación finaliza.
   */
  setStorage(key: string, value: string) {
    Preferences.set({key: key, value: value});
  }

  /**
   * Recupera un valor del almacenamiento persistente.
   *
   * @param key - Clave del valor a obtener.
   * @returns Promesa con un objeto que contiene la propiedad `value`.
   *          `value` puede ser `null` si la clave no existe.
   */
  getStorage(key: string) {
    return Preferences.get({key: key});
  }

  /**
   * Elimina un valor del almacenamiento persistente.
   *
   * @param key - Clave del valor a eliminar.
   * @returns Promesa que se resuelve cuando se completa la eliminación.
   */
  removeStorage(key: string) {
    Preferences.remove({key: key});
  }

  /**
   * Borra todos los datos del almacenamiento persistente.
   *
   * @returns Promesa que se resuelve cuando se han limpiado todos los datos.
   */
  clearStorage() {
    Preferences.clear();
  }

  /**
   * Almacena un valor en el almacenamiento de sesión del navegador.
   *
   * @param key - Clave bajo la cual se guardará el valor.
   * @param value - Valor a almacenar.
   */
  setSession(key: string, value: string) {
    sessionStorage.setItem(key, value);
  }

  /**
   * Recupera un valor del almacenamiento de sesión del navegador.
   *
   * @param key - Clave del valor a obtener.
   * @returns El valor asociado a la clave, o `null` si no existe.
   */
  getSession(key: string) {
    return sessionStorage.getItem(key);
  }

}
