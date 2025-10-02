import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor, HttpErrorResponse } from '@angular/common/http';
import { Observable, from, throwError } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';
import { StorageService } from 'src/app/services/storage/storage.service';
import { Router } from '@angular/router';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  /**
   * Constructor del interceptor de autenticación.
   * 
   * @param {StorageService} storageService - Servicio de almacenamiento para obtener el token de autenticación.
   */
  constructor(private storageService: StorageService, private router: Router) {}

  /**
   * Intercepta las solicitudes HTTP salientes y añade el token de autenticación 
   * como encabezado si está disponible.
   * 
   * @param {HttpRequest<any>} request - La solicitud HTTP que será interceptada.
   * @param {HttpHandler} next - El siguiente manejador en la cadena de interceptores.
   * @returns {Observable<HttpEvent<any>>} Un observable que emite el evento HTTP con o sin el encabezado de autenticación.
   * 
   * @example
   * intercept(request, next).subscribe((event) => {
   *   console.log('Evento HTTP:', event);
   * });
   */
  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return from(this.storageService.getStorage('token')).pipe(
      switchMap((storageResponse: any) => {
        const token = storageResponse?.value;
        if (token) {
          const cloned = request.clone({
            setHeaders: {
              Authorization: `Bearer ${token}`
            }
          });
          return next.handle(cloned);
        }
        return next.handle(request);
      }),
      catchError((err: HttpErrorResponse) => {
        if (err.status === 401) {
          // Opcional: limpiar token en storage
          this.storageService.removeStorage('token');
          // Redirigir al login
          this.router.navigate(['/auth']);
        }
        // Re-lanzamos el error para que otros handlers (o componentes) lo puedan procesar
        return throwError(() => err);
      })
    );
  }
}
