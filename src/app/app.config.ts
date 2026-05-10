import { ApplicationConfig, importProvidersFrom, InjectionToken, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { OAuthModule } from 'angular-oauth2-oidc';
import { routes } from './app.routes';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { AuthInterceptor } from './core/arq/auth/auth-interceptor';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { OverlayModule } from '@angular/cdk/overlay';
import { CustomDateAdapter } from './shared/adapters/custom-date-adapter';
 
export const APP_CONFIG_CONSTANTES = new InjectionToken<any>('app.config.constantes');
 
export const MY_DATE_FORMATS = {
  parse:   { dateInput: 'DD/MM/YYYY' },
  display: {
    dateInput:          'DD/MM/YYYY',
    monthYearLabel:     'MMM YYYY',
    dateA11yLabel:      'DD/MM/YYYY',
    monthYearA11yLabel: 'MMMM YYYY',
  },
};
 
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptorsFromDi()),
    importProvidersFrom(OAuthModule.forRoot(), OverlayModule),
    // Interceptor
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
    // ── Fecha DD/MM/YYYY para toda la aplicación ──────────────────────────
    { provide: MAT_DATE_LOCALE,  useValue: 'es-BO'          },
    { provide: DateAdapter,      useClass: CustomDateAdapter },
    { provide: MAT_DATE_FORMATS, useValue: MY_DATE_FORMATS  },
  ],
};