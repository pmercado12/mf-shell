import { ChangeDetectorRef, Component, inject, signal, ViewChild } from '@angular/core';
import { MatSidenav } from '@angular/material/sidenav';
import { MatTree } from '@angular/material/tree';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from 'src/app/core/arq/auth/auth-service';
import { MATERIAL_MODULES } from 'src/app/shared/components/ui/material-components/material-components';

interface Formulario {
  nombre: string;
  ruta?: string;
  icon?: string;
  children?: Formulario[];
}

const EXAMPLE_DATA: Formulario[] = [
  {
    nombre: 'Formulario 100',
    children: [{ nombre: 'Registro', ruta: 'formulario100', icon: 'edit_document' }],
  },
  {
    nombre: 'Formulario 170',
    children: [{ nombre: 'Procesos', ruta: 'formulario170', icon: 'assignment_ind' }],
  },
];

@Component({
  selector: 'app-layout-public-screen',
  imports: [...MATERIAL_MODULES, RouterOutlet, RouterLink],
  templateUrl: './layout-public-screen.html',
  styleUrl: './layout-public-screen.scss',
})
export class LayoutPublicScreen {
  authService = inject(AuthService);
  //login:string | null = '';

  login = signal('');
  private cdr = inject(ChangeDetectorRef);
  @ViewChild('sidenav') sidenav!: MatSidenav;

  constructor(private router: Router) {}
}
