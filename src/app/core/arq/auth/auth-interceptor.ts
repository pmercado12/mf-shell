import { HttpErrorResponse, HttpEvent, HttpHandler, HttpRequest } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, Observable, throwError } from 'rxjs';
import { APP_CONFIG_CONSTANTES } from 'src/app/app.config';

@Injectable({
  providedIn: 'root'
})
export class AuthInterceptor {
  private router = inject(Router);
  private config = inject(APP_CONFIG_CONSTANTES);

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const authReq = req.clone({
      withCredentials: true, // Envía automáticamente la Cookie de Redis/Spring
      setHeaders: {
        'X-Requested-With': 'XMLHttpRequest' // Evita que Spring devuelva popups de login básicos
      }
    });

    return next.handle(authReq).pipe(
      catchError((error: HttpErrorResponse) => {
        console.log("error°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°", error);
        if (error.status === 401) {
          const redirectUri = encodeURIComponent(this.config.auth.redirectUri);
          window.location.href = this.config.modulos['ms-cla'] + '/oauth2/authorization/keycloak?redirect_uri=' + redirectUri;
        }
        return throwError(() => error);
      })
    );
  }

}
