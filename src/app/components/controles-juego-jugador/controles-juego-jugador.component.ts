import { Component, OnInit } from '@angular/core';
import { JuegoService } from '../../../services/juego.service';
import { TablerosService } from '../../../services/tableros.service';

@Component({
  selector: 'app-controles-juego-jugador',
  templateUrl: './controles-juego-jugador.component.html',
  styleUrls: ['./controles-juego-jugador.component.scss'],
})
export class ControlesJuegoJugadorComponent implements OnInit { 
    
    constructor(
      public juegoService: JuegoService,
      public tablerosService: TablerosService
    ) { 
    }
  
    ngOnInit() {   
      this.juegoService.contadorCarta();
    }
   
  regresarTableros(){
    this.juegoService.marcarSalaEspera();
  }

  }
  