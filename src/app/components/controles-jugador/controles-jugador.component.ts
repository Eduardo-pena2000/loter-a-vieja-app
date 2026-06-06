import { Component, OnInit } from '@angular/core';
import { JuegoService } from 'src/services/juego.service';

@Component({
  selector: 'app-controles-jugador',
  templateUrl: './controles-jugador.component.html',
  styleUrls: ['./controles-jugador.component.scss'],
})
export class ControlesJugadorComponent implements OnInit {

  constructor(
    public juegoService:JuegoService,
  ) { }

  ngOnInit() {}
 
  cambiarEstatusJugador(){
    this.juegoService.cambiarEstatusJugador();
  }

}
