import { Component, OnInit } from '@angular/core';
import { Output, EventEmitter } from '@angular/core';
import { Tablero } from 'src/models/tablero.model';
import { TablerosService } from '../../../services/tableros.service';
import { JuegoService } from '../../../services/juego.service';
import { AlertController, ToastController } from '@ionic/angular'; 
import { Gesture, GestureController } from '@ionic/angular';
import { AnimationController, DomController } from '@ionic/angular';   

@Component({
  selector: 'app-tableros-juego',
  templateUrl: './tableros-juego.component.html',
  styleUrls: ['./tableros-juego.component.scss'],
})
export class TablerosJuegoComponent implements OnInit {

  @Output() evento = new EventEmitter<string>(); 
  public tableros: Tablero[] = [];
  public paginar: number = 0;
  public arregloPaginas = [];
  slideOpts = {
    initialSlide: 0,
    speed: 400, 
  };
  constructor(
    public toastController: ToastController,
    public tablerosService: TablerosService,
    public juegoService: JuegoService,
    public alertController: AlertController,
    private gestureCtrl: GestureController,


    private domCtrl: DomController,
  ) {
    this.tableros = this.tablerosService.getTablerosJugando();
    for(let i = 0; i <  Math.ceil(this.tableros.length/4); i++){
      this.arregloPaginas.push(i);
    }
    
   }

  ngOnInit() {}

  ionViewWillEnter(){ 
  }

  cambiarVentana(){
    this.evento.emit('jugadores');
  }
  agregarTablero(){ 
    this.evento.emit('selecciona-tablero');
  }

 
  async open_picker( idTablero ){  
    const alert = await this.alertController.create({
      cssClass: 'my-custom-class',
      header: 'Tablero',
      message: `<br/>¿Qué deseas hacer con este tablero?` ,
      buttons: [ 
      {
        text: 'Retirar de la lista',
        role: 'retirar',
        cssClass: 'secondary',
        handler: async () => {
          console.log("Retirar tablero ");
          await this.quitarTablero(idTablero);
          //await this.tablerosService.quitarTableroActivo(idTablero);
          this.tableros = await this.tablerosService.getTablerosJugando();
        }
      },
        {
          text: 'Cancelar',
          role: 'cancelar', 
          handler: () => {
            
          }
        },
      ]
    }); 

    await alert.present(); 
  }


  async quitarTablero(idTablero: string){
    console.log('SeleccionaTableroJuegoComponent | quitarTablero',idTablero);
     
    let respuesta = await this.juegoService.quitarTableroJuego( idTablero );
    console.log('Respuesta quitarTablero: ', respuesta);
    if(respuesta.respuesta){ 
      this.tablerosService.setTablerosActivos( respuesta.tableros ); 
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

  calculaPosicionTablero(noTableroF ){
    let noTablero = noTableroF + this.valorBasePagina();
    let cuantosTableros = this.tableros.length;

    if(noTablero == cuantosTableros - 1 && cuantosTableros % 2 != 0){
      return 'cen'
    }
    if(noTablero % 2 == 0){
      return 'izq';
    }else{
      return 'der';
    }  
  }

  paginarCartas(noPagina: number){
    console.log("Pagina " + noPagina);
    this.paginar = noPagina;
  }
  valorBasePagina(){
    return this.paginar*4;
  }

  tablerosListar(paginaTableros: number){
    //let paginaTableros = this.paginar ;
    let listaTableros = [];
    for(let i = 0 ; i < this.tableros.length ; i++){
      if(paginaTableros == 0 && ( i == 0 || i == 1 || i == 2 || i == 3 ) ){
        listaTableros.push(this.tableros[i]);
      }
      if(paginaTableros == 1 && ( i == 4 || i == 5 || i == 6 || i == 7 ) ){
        listaTableros.push(this.tableros[i]);
      }
      if(paginaTableros == 2 && ( i == 8 || i == 9 || i == 10 || i == 11 ) ){
        listaTableros.push(this.tableros[i]);
      }
      if(paginaTableros == 3 && ( i == 12 || i == 13 || i == 14 || i == 15 ) ){
        listaTableros.push(this.tableros[i]);
      }
    }
    return listaTableros;
  }
 
}
