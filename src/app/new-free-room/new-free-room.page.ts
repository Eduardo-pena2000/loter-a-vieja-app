import { Component, OnInit } from '@angular/core';

import { MenuController } from '@ionic/angular'; 
import { Location } from "@angular/common";import { JuegoService } from 'src/services/juego.service'; 
import { TablerosService } from '../../services/tableros.service';
import { AlertController } from '@ionic/angular';
import { Router } from '@angular/router';
//Para mostrar las monedas.
import { JugadorService } from 'src/services/jugador.service';

@Component({
  selector: 'app-new-free-room',
  templateUrl: './new-free-room.page.html',
  styleUrls: ['./new-free-room.page.scss'],
})
export class NewFreeRoomPage implements OnInit {
 

  public mostrar = "tableros"; //"jugadores";
  public opcionActiva = 'tableros'; //juego

  constructor(
    public menuCtrl: MenuController,
    private location: Location,
    public juegoService:JuegoService,
    public tablerosService: TablerosService,
    public alertController: AlertController,
    private router: Router,
    public jugadorService: JugadorService
  ) {
    
    if(this.juegoService.idSala == 'ABCDE'){
      this.router.navigate(['/home']);
    }

   }

  ngOnInit() {
    this.tablerosService.resetTablerosActivos();
    //this.animation();
  }
  ionViewWillEnter(){
    this.menuCtrl.enable(false); 
  }

  ionViewDidLeave(){
    this.menuCtrl.enable(true); 
    this.juegoService.desconectarPartida();
    console.log("Desconectar de la partida");
  }
  
  async presentarAlertaSalir() {
    const alert = await this.alertController.create({
      cssClass: 'my-custom-class',
      header: 'Confirmación', 
      message: '¿Estás seguro(a) que deseas abandonar la partida?',
      buttons: [{
        text: 'Cancelar',
        role: 'cancel',
        cssClass: 'secondary',
        handler: () => {
          console.log('Cancelar');
        }
      },{
        text: 'Salir', 
        cssClass: 'secondary',
        handler: () => {
          console.log('SI SALIR!!');
          this.regresar();
        }
      }]
    });

    await alert.present();
  }
  regresar() {
    this.location.back();
  } 
  showMenu() {
    this.menuCtrl.open();
  }

  mostrarTableros(){
    
  } 
  cambiarVentanaF(nombreVentana){
    this.mostrar = nombreVentana;

    console.log('cambiarVentanaF', this.mostrar);
  }
  activar(opcion){
    switch(opcion){
      case 'juego':
      this.mostrar = 'jugadores';
        break;
      case 'tableros':
        this.mostrar = 'tableros';
        break;
      case 'opciones':
        break;
    }
    this.opcionActiva = opcion;
  }


}
