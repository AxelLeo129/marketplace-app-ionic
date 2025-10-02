import { Injectable } from '@angular/core';
import {
  CanActivate,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  Router,
  UrlTree
} from '@angular/router';
import { StorageService } from '../services/storage/storage.service';
import { Strings } from '../enum/strings.enum';

/**
 * Guard que determina si la pantalla de bienvenida debe mostrarse o redirigir al flujo de autenticación.
 *
 * @see {@link StorageService.getStorage} para la lectura de la clave de introducción.
 */
@Injectable({
  providedIn: 'root'
})
export class WelcomeGuard implements CanActivate {

  /**
   * Crea una instancia de WelcomeGuard.
   *
   * @param router - Servicio de enrutamiento para navegación programática.
   * @param storageService - Servicio para acceder al almacenamiento local.
   */
  constructor(private router: Router, private storageService: StorageService) {}

  /**
   * Comprueba si el usuario debe ver la pantalla de introducción.
   *
   * Este método lee la clave configurada en {@link Strings.INTRO_KEY} del localStorage. Si no existe,
   * permite la navegación; de lo contrario, redirige al módulo de autenticación.
   *
   * @async
   * @param route - Snapshot de la ruta que se intenta activar.
   * @param state - Estado del router en el momento de la petición.
   * @returns Una promesa que resuelve en `true` para permitir la ruta,
   *          o un `UrlTree` para redirigir a `/auth`.
   */
  async canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Promise<boolean | UrlTree> {
    
    // Lee la variable de localStorage
    const token = await this.storageService.getStorage(Strings.INTRO_KEY);

    if (!token.value) {
      // Si existe, permitimos la navegación
      return true;
    }

    // Si no existe, redirigimos a login (o donde prefieras)
    return this.router.navigate(['/auth']);
  }
}
