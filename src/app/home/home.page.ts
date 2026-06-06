import { Component } from '@angular/core';
import { MenuController } from '@ionic/angular';
import { Router } from '@angular/router';
import { JugadorService } from '../../services/jugador.service'; 

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {

  public opcionActiva = 'opciones';
  public usuario_vip = true;

  constructor(
    private menuCtrl: MenuController,
    private router: Router,
    public jugadorService: JugadorService
  ) {
    this.opcionActiva = 'opciones';
  }

  activar(opcion){
    this.opcionActiva = opcion;
  }

  showMenu(){
    console.log("Click menu");
    this.menuCtrl.toggle();
  }
  closeMenu(){
    console.log("Click menu");
    this.menuCtrl.close();
  }
 
}
