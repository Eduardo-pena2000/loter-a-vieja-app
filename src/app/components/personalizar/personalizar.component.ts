import { Component, OnInit } from '@angular/core';
import { JugadorService } from '../../../services/jugador.service';

@Component({
  selector: 'app-personalizar',
  templateUrl: './personalizar.component.html',
  styleUrls: ['./personalizar.component.scss'],
})
export class PersonalizarComponent implements OnInit {

  public audio = 'hombre';
  constructor(
    public jugadorService: JugadorService,
  ) { 
    this.audio = this.jugadorService.audio;
  }

  ngOnInit() {}

  marcarFigura( nombre: string){
    this.jugadorService.guardarFigura( nombre );
  }

  cambiarAudio(ev: any) { 
    this.jugadorService.guardarAudio( this.audio );
  }

}
