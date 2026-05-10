import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { OAuthService } from 'angular-oauth2-oidc';
import { APP_CONFIG_CONSTANTES } from '../../app.config';
import { Router } from '@angular/router';

@Component({
    selector: 'app-login-screen',
    imports: [],
    templateUrl: './login-screen.html',
    styleUrl: './login-screen.scss',
})
export class LoginScreen {
    
    

    constructor(
        private router: Router
    ) { }

}
