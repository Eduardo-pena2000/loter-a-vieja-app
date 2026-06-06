import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Socket } from 'ngx-socket-io';
import { PartidasService } from '../../../services/partidas.service';
import { JuegoService } from '../../../services/juego.service';
import { TablerosService } from '../../../services/tableros.service';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-listar-free',
  templateUrl: './listar-free.component.html',
  styleUrls: ['./listar-free.component.scss'],
})
export class ListarFreeComponent implements OnInit {
   
  constructor(
    private router: Router,
    public partidasService: PartidasService,
    public juegoService: JuegoService,
    public alertController: AlertController,
    public tablerosService: TablerosService,
  ) { }

  ngOnInit() {
    this.cargarJuegos();
  }

  ionViewWillEnter(){ 
    this.cargarJuegos();
  }
  crear_sala(){
    console.log("Crear sala");
    this.router.navigate(['/create-room']);
  }
  
  cargarJuegos(){
    this.partidasService.cargarJuegosFree();
  } 
  async ingresarPartida(idPartida){
    console.log("Wait room"); 
    console.log(" this.idSala ", idPartida);
    let sala = await this.juegoService.cargarSala( idPartida );
    if(sala){ 
      this.router.navigate(['/wait-room']);
    }else{
      this.presentarAlertaError();
    } 
  } 
  async presentarAlertaError() {
    const alert = await this.alertController.create({
      cssClass: 'my-custom-class',
      header: 'Alerta', 
      message: 'La sala se llenó o se cerró.',
      buttons: ['Aceptar']
    });

    await alert.present();
  }
  nombreHost(partida: any){
    let nombre = "";
    partida.jugadores.forEach(jugador => {
      if(jugador.idSocket == partida.idSocketHost){
        nombre = jugador.nombre;
      }
    });
    if(nombre == ''){
      nombre = "Sin nombre";
    }
    return nombre;
  }
  
}
