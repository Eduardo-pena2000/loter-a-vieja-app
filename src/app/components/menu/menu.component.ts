import { Component, OnInit } from '@angular/core';
import { MenuController } from '@ionic/angular'; //import MenuController to access toggle() method.
import { Router } from '@angular/router';
import { JugadorService } from '../../../services/jugador.service';
import { JuegoService } from '../../../services/juego.service';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss'],
})
export class MenuComponent implements OnInit {

  constructor(
    public menuCtrl: MenuController,
    private router: Router,
    public jugadorService: JugadorService,
    public juegoService: JuegoService
  ) { 
  }

  ngOnInit() {

  }

  cerrarMenu(){
    console.log("Cerrar menu");
    this.menuCtrl.close();
  }
  abrirMenu(){
    this.menuCtrl.open();
  }
  cerrarSesion(){
    this.jugadorService.cerrarSesion();
    this.router.navigate(['/login']);
    this.cerrarMenu();
  }
  irInicio(){
    console.log("Ir inicio");
    this.router.navigate(['/home']);
    this.cerrarMenu();
  }
  irTableros(){
    console.log("Ir tableros");
    this.router.navigate(['/my-boards']);
    this.cerrarMenu();
  }
  irPersonalizar(){
    console.log("Ir personalizar");
    this.router.navigate(['/personalize']);
    this.cerrarMenu();
  }
  obtenerMonedas(){
    console.log("Traer monedas");
    this.router.navigate(['/get-coins']);
    this.cerrarMenu();
  }
  visitarMiPerfil(){
    console.log("Ir a mi perfil");
    this.router.navigate(['/my-profile']);
    this.cerrarMenu();
  }
  cupones(){
    console.log("Ir a cupones");
    this.router.navigate(['/cupon']);
    this.cerrarMenu();
  }
}
