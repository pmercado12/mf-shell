import { inject, Injectable } from '@angular/core';
import { OAuthService } from 'angular-oauth2-oidc';
import { APP_CONFIG_CONSTANTES } from '../../../app.config';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class AuthService {
    private initialized = false;
    oauthService = inject(OAuthService);
    config = inject(APP_CONFIG_CONSTANTES);
    httpClient = inject(HttpClient);

    constructor() {

    }
        
    isLoggedIn(): boolean {        
        const token = this.oauthService.getAccessToken();
        if (!token) return false;

        // Validación real del exp del JWT
        const payload = JSON.parse(atob(token.split('.')[1]));
        const now = Math.floor(Date.now() / 1000);

        return payload.exp > now;
    }

    getMe(): Observable<any> {        
        return this.httpClient.get(this.config.modulos['ms-cla'] + '/clasificadores/listar?idTipoClasificador=2');
    }
}
