// src/app/auth/local-storage.guard.ts
import { Injectable } from '@angular/core';
import {
  CanActivate,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  Router,
  UrlTree
} from '@angular/router';
import { StorageService } from '../services/storage/storage.service';

/**
 * AuthGuard que impide el acceso a rutas protegidas si no existen credenciales válidas.
 *
 * @see StorageService.getStorage
 */
@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  /**
   * Crea una instancia de AuthGuard.
   *
   * @param router - Servicio de enrutamiento para gestionar redirecciones.
   * @param storageService - Servicio para acceder al almacenamiento local.
   */
  constructor(private router: Router, private storageService: StorageService) {}

  /**
   * Determina si la ruta puede activarse comprobando la existencia de token y usuario.
   *
   * Lee las claves "token" y "user" del localStorage mediante StorageService.
   * Si ambas están presentes, permite la navegación; de lo contrario, redirige al
   * flujo de bienvenida.
   *
   * @async
   * @param route - Snapshot de la ruta que se intenta activar.
   * @param state - Estado actual del router, con información de la URL.
   * @returns Promise que resuelve en `true` para permitir la ruta,
   *          o un `UrlTree` que redirige a `/welcome`.
   */
  async canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Promise<boolean | UrlTree> {
    
    // Lee la variable de localStorage
    const token = await this.storageService.getStorage("token");
    const user = await this.storageService.getStorage("user");

    if (token.value && user.value) {
      // Si existe, permitimos la navegación
      return true;
    }

    // Si no existe, redirigimos a login (o donde prefieras)
    return this.router.navigate(['/welcome']);
  }
}
