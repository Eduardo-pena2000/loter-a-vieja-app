import { Component, OnInit, Input } from '@angular/core';
import { JuegoService } from 'src/services/juego.service';
import { Output, EventEmitter } from '@angular/core';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-jugadores-sala',
  templateUrl: './jugadores-sala.component.html',
  styleUrls: ['./jugadores-sala.component.scss'],
})
export class JugadoresSalaComponent implements OnInit {

  @Input() tipoJugadores: string = 'B';
  @Output() evento = new EventEmitter<string>(); 

  constructor( 
    public juegoService:JuegoService,
    public alertController: AlertController,
  ) { }

  ngOnInit() {}

  mostrarTableros(){
    console.log("Mostrar tableros");
  }

  iniciarJuego(){
    this.juegoService.marcarInicioJuego();
    console.log("Iniciar juego"); 
  }
 
  cambiarVentana(){
    console.log("JugadoresSalaComponent | cambiarVentana");
    this.evento.emit('tableros');
  }

  async abrirExpulsar( idSocketJugador: string, nombreJugador: string ){
    if(this.juegoService.idHost != idSocketJugador && this.tipoJugadores == 'A'){
        
      const alert = await this.alertController.create({
        cssClass: 'my-custom-class',
        header: 'Expulsar',
        message: `<br/>¿Deseas expulsar a ${ nombreJugador }?`, 
        buttons: [
          {
            text: 'Cancelar',
            role: 'cancel',
            cssClass: 'secondary',
            handler: () => {
              
            }
          }, {
            text: 'Expulsar',
            handler: (  ) => {
              this.juegoService.expulsarJugador(idSocketJugador); 

            }
          }
        ]
      }); 

      await alert.present(); 

    }
  }
}
