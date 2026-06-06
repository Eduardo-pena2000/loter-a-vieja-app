import { Component, OnInit, ViewChild } from '@angular/core';
import { JuegoService } from 'src/services/juego.service';
import { IonSelect } from '@ionic/angular';

@Component({
  selector: 'app-opciones-menu',
  templateUrl: './opciones-menu.component.html',
  styleUrls: ['./opciones-menu.component.scss'],
})
export class OpcionesMenuComponent implements OnInit {

  @ViewChild('selectTipoJuego') selectTipoJuego: IonSelect; 
  @ViewChild('selectTiempo')    selectTiempo: IonSelect;  

  constructor(
    public juegoService:JuegoService,
  ) { }

  ngOnInit() {}

  cambiarTipoSala(){
    this.juegoService.cambiarTipoSala();
  }
  cambiarTipoJuego(evento){ 
    this.juegoService.cambiarTipoJuego( evento.detail.value );
  }
  cambiarTiempoJuego(evento){ 
    this.juegoService.cambiarTiempoJuego( evento.detail.value );
  }
  iniciarJuego(){
    this.juegoService.marcarInicioJuego();
    console.log("Iniciar juego"); 
  }
  openSelect()
  { 
    this.selectTipoJuego.open();
  }
  openSelectTiempo()
  { 
    this.selectTiempo.open();
  }

 
}
