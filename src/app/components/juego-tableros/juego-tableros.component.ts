import { Component, OnInit, ElementRef, ViewChild} from '@angular/core';
import { Output, EventEmitter } from '@angular/core';
import { Tablero } from 'src/models/tablero.model';
import { TablerosService } from '../../../services/tableros.service';
import { JuegoService } from '../../../services/juego.service';
import { JugadorService } from '../../../services/jugador.service';
import { Animation, AnimationController } from '@ionic/angular';

@Component({
  selector: 'app-juego-tableros',
  templateUrl: './juego-tableros.component.html',
  styleUrls: ['./juego-tableros.component.scss'],
})
export class JuegoTablerosComponent implements OnInit {

  @ViewChild("myImage") myImage: ElementRef;
  @Output() evento = new EventEmitter<string>(); 
  public tableros: Tablero[] = [];
  public contadorclick = 0; 
  public paginar: number = 0;
  public arregloPaginas = [];
  slideOpts = {
    initialSlide: 0,
    speed: 400, 
  };

  constructor(
    public tablerosService: TablerosService,
    public juegoService: JuegoService,
    public jugadorService: JugadorService,
    private animationCtrl: AnimationController,
  ) {
    this.tableros = this.tablerosService.getTablerosJugando(); 
    for(let i = 0; i <  Math.ceil(this.tableros.length/4); i++){
      this.arregloPaginas.push(i);
    }
   }

  ngOnInit() { 
  } 

  cambiarVentana(){
    this.evento.emit('jugadores');
  }
  agregarTablero(){ 
    this.evento.emit('selecciona-tablero');
  }
  texto(){
    return '' + this.jugadorService.figura;
  }
  animarManita(carta){
    console.log("animarManita");
    if(this.contadorclick % 3 == 0 && this.contadorclick > 1){ 
      const btn = document.querySelector('.'+carta)
      btn.classList.add('animation')
      setTimeout(() => {
        btn.classList.remove('animation');
        this.contadorclick = 0;
      }, 750);
    } else {
     this.contadorclick++;
    }
  }
  clickCarta(tablero: Tablero, posicion: number){
    console.log('carta-'+ posicion + '-' + tablero.idTablero );
    this.juegoService.ponerFrijolCarta( tablero.idTablero, tablero.cartas[ posicion ] ); 
    this.animarManita('carta-'+ posicion + '-' + tablero.idTablero); 
    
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