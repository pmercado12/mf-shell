import { Routes } from '@angular/router';
import { LoginScreen } from './pages/login-screen/login-screen';
import { HomeScreen } from './home/home-screen/home-screen';
import { LayoutPublicScreen } from './layout/layout-public-screen/layout-public-screen';
import { LayoutScreen } from './layout/layout-screen/layout-screen';
import { InicioScreen } from './inicio/inicio-screen/inicio-screen';
import { loadRemoteModule } from '@angular-architects/native-federation';

export const routes: Routes = [
    {
        path: '',
        component: LayoutPublicScreen,
        children: [
            { path: '', component: HomeScreen },
            { path: 'login', component: LoginScreen },
            {
                path: 'formularioRegistro',
                loadChildren: () => loadRemoteModule('ben-registro-natutal', './routes').then((m) => m.routes)
            }
        ]
    },
    {
        path: 'admin',
        component: LayoutScreen,
        //canActivate: [AuthGuard],
        children: [
            { path: 'inicio', component: InicioScreen },
        ]
    },
    { path: '**', redirectTo: '' }
];
