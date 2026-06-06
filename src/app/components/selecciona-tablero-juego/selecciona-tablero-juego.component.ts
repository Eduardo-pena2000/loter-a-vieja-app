import { Component, OnInit } from '@angular/core';
import { Output, EventEmitter } from '@angular/core';
import { ToastController } from '@ionic/angular';
import { TablerosService } from '../../../services/tableros.service';
import { JuegoService } from '../../../services/juego.service';

@Component({
  selector: 'app-selecciona-tablero-juego',
  templateUrl: './selecciona-tablero-juego.component.html',
  styleUrls: ['./selecciona-tablero-juego.component.scss'],
})
export class SeleccionaTableroJuegoComponent implements OnInit {

  @Output() evento = new EventEmitter<string>(); 
  public listarTableros = [];
  
  constructor(
    public tableroService: TablerosService,
    public toastController: ToastController,
    public tablerosService: TablerosService,
    public juegoService: JuegoService
  ) { 
    this.listarTableros = tableroService.getTodosTableros();
  }

  ngOnInit() {}

  nuevoTablero(){
    console.log('SeleccionaTableroJuegoComponent | nuevoTablero');
    this.tablerosService.setTableroEditar( '' );
    this.evento.emit('nuevo-tablero');
  }
  editarTablero(idTablero){
    console.log('SeleccionaTableroJuegoComponent | editarTablero',idTablero);
    //this.evento.emit('editar-tablero');
    
    console.log("Usar tablero", idTablero);
    this.tablerosService.setTableroEditar( idTablero );
    this.evento.emit('nuevo-tablero');
  }
  regresar(){
    console.log('SeleccionaTableroJuegoComponent | regresar');
    this.evento.emit('tableros');
  }
  async usarTablero(idTablero){ 
    console.log('SeleccionaTableroJuegoComponent | usarTablero',idTablero);

    let respuesta = await this.juegoService.usarTableroJuego( idTablero );
    console.log('Respuesta usarTablero: ', respuesta);
    if(respuesta){ 
      this.tableroService.setTablerosActivos( respuesta.tableros ); 
      if(this.juegoService.maximoTableros()){
        this.mensajeAlerta('Máximo de tableros alcanzado','success');
      }
    }else{
      this.mensajeAlerta('No se pudo agregar el tablero','danger');
    } 
  }
  async quitarTablero(idTablero){
    console.log('SeleccionaTableroJuegoComponent | quitarTablero',idTablero);
     
    let respuesta = await this.juegoService.quitarTableroJuego( idTablero );
    console.log('Respuesta quitarTablero: ', respuesta);
    if(respuesta.respuesta){ 
      this.tableroService.setTablerosActivos( respuesta.tableros ); 
    }else{
      this.mensajeAlerta('No se pudo retirar el tablero','danger');
    } 
  }

  
  async mensajeAlerta( mensaje: string, colorA: string) { 
    const toast = await this.toastController.create({ 
      message: mensaje,
      duration: 2000,
      position: 'bottom',
      color: colorA
    });
    toast.present();
  }


}
