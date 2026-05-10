import { initFederation } from '@angular-architects/native-federation';

const response = await fetch('/config.json');
const configConstantes = await response.json();

console.log('Configuración Constantes:', configConstantes);

initFederation(configConstantes.modulesFederation)
  .catch(err => console.error(err))
  .then(() => import('./bootstrap').then(m => m.bootstrap(configConstantes)))
  .catch(err => console.error(err));
