import { ChangeDetectorRef, Component, inject, signal, ViewChild } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../core/arq/auth/auth-service';
import { MATERIAL_MODULES } from 'src/app/shared/components/ui/material-components/material-components';
import { MatSidenav} from '@angular/material/sidenav';
import { MatTree } from '@angular/material/tree';

interface Formulario {
  nombre: string;
  ruta?: string;
  icon?: string;
  children?: Formulario[];
}

const EXAMPLE_DATA: Formulario[] = [
  {
    nombre: 'Formulario 100',
    children: [{nombre: 'Registro', ruta:'formulario100', icon:'edit_document'}],
  },
  {
    nombre: 'Formulario 170',
    children: [{nombre: 'Procesos', ruta:'formulario170', icon:'assignment_ind'}],
  },
];

@Component({
    selector: 'app-layout-screen',
    imports: [...MATERIAL_MODULES, RouterOutlet, RouterLink, RouterLinkActive],
    templateUrl: './layout-screen.html',
    styleUrl: './layout-screen.scss',
})
export class LayoutScreen {
    authService = inject(AuthService);    
    //login:string | null = '';

    login = signal('');
    private cdr = inject(ChangeDetectorRef);
     @ViewChild('sidenav') sidenav!: MatSidenav;


    constructor(
        private router: Router
    ) { }

    ngOnInit(){
      this.authService.getMe().subscribe(data => {
            console.log("data", data);
            this.login = data.username;
        });
    }


    closeNav() {
    this.sidenav.close();
  }

  openNav() {
    this.sidenav.open();
  }


  //////////////////////
  @ViewChild('tree') tree: MatTree<any> | undefined;
  childrenAccessor = (node: Formulario) => node.children ?? [];
  dataSource = EXAMPLE_DATA;
  hasChild = (_: number, node: Formulario) => !!node.children && node.children.length

  cerrarColapse(){
    this.tree!.collapseAll();
    this.closeNav();
  }
}
