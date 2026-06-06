import { Component, OnInit, ViewChild } from '@angular/core';
import { JuegoService } from 'src/services/juego.service';
import { IonSelect } from '@ionic/angular'; 

@Component({
  selector: 'app-controles-admin',
  templateUrl: './controles-admin.component.html',
  styleUrls: ['./controles-admin.component.scss'],
})
export class ControlesAdminComponent implements OnInit {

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

  openSelect()
  { 
    this.selectTipoJuego.open();
  }
  openSelectTiempo()
  { 
    this.selectTiempo.open();
  }
 
}
