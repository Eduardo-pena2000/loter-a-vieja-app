import { Component, OnInit } from '@angular/core';
import { JuegoService } from '../../../services/juego.service';
import { TablerosService } from '../../../services/tableros.service';

@Component({
  selector: 'app-controles-juego-admin',
  templateUrl: './controles-juego-admin.component.html',
  styleUrls: ['./controles-juego-admin.component.scss'],
})
export class ControlesJuegoAdminComponent implements OnInit {
  
  public botonDesactivado = false;
  constructor(
    public juegoService: JuegoService,
    public tablerosService: TablerosService
  ) {
  } 

  
  ngOnInit() { 
    this.juegoService.contadorCartaAdmin();
  }
 
  regresarTableros(){
    this.juegoService.marcarSalaEspera();
    this.juegoService.marcarFinJuego();
  }

  cartaAleatoria(){
    this.juegoService.sacarCartaAleatoria();
  }
  sacarCarta(){
    if(this.juegoService.esHost()){
      this.desactivarBoton();
      this.juegoService.cartaManual();
    } 
  }
  desactivarBoton(){
    console.log("Botón desactivado");
    this.botonDesactivado = true;
    setTimeout( () => {
      this.botonDesactivado = false;
      console.log("Botón activado");
    },1500);
  }
}
