import { Component, OnInit } from '@angular/core';
import { MenuController } from '@ionic/angular'; 
import { Location } from "@angular/common";;
import { Router } from '@angular/router';
import { JuegoService } from '../../services/juego.service';
import { JugadorService } from 'src/services/jugador.service';

@Component({
  selector: 'app-create-room',
  templateUrl: './create-room.page.html',
  styleUrls: ['./create-room.page.scss'],
})
export class CreateRoomPage implements OnInit {

  public nombreSala:string;
  public tiposJuego     = [];
  public numeroJuegos   = [];
  public tiposSala      = [];
  public segundosJuegos = [];

  public modoJuego      = "A";
  public totalTiradas   = "A";
  public tipoSala       = "A";
  public tiempoJuego    = "A";
  /*
  
  public modoJuego      = "G";
  public totalTiradas   = "D";
  public tipoSala       = "B";
  public tiempoJuego    = "E";
   */
  
  constructor(
    public menuCtrl: MenuController,
    private location: Location,
    private router: Router,
    private juegoService: JuegoService,
    public jugadorService: JugadorService,
  ) {
    //this.nombreSala     = this.juegoService;
    this.tiposJuego     = this.juegoService.tiposJuego;
    this.numeroJuegos   = this.juegoService.numeroJuegos;
    this.tiposSala      = this.juegoService.tiposSala;
    this.segundosJuegos = this.juegoService.segundosJuegos;
  }

  ngOnInit() {
        
  }
  regresar(){
    this.location.back();
  }

  showMenu(){
    this.menuCtrl.open();
  }

  crearSala(){
    console.log("CreateRoomPage | Crear sala"); 

    console.log("modoJuego", this.modoJuego);
    console.log("totalTiradas", this.totalTiradas);
    console.log("tipoSala", this.tipoSala);
    console.log("tiempoJuego", this.tiempoJuego);

    this.juegoService.crearSala(this.modoJuego, this.totalTiradas, this.tipoSala, this.tiempoJuego);
  }
}
