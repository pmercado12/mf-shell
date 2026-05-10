import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { APP_CONFIG_CONSTANTES, appConfig } from './app/app.config';


export function bootstrap(configConstantes: any) {
  appConfig.providers.push({ provide: APP_CONFIG_CONSTANTES, useValue: configConstantes });  
  return bootstrapApplication(App, appConfig);
}