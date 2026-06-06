import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MenuController } from '@ionic/angular';
import { ChangeDetectorRef } from '@angular/core';
import { AlertController } from '@ionic/angular';

import { Output, EventEmitter } from '@angular/core';
import { TablerosService } from 'src/services/tableros.service';

@Component({
  selector: 'app-nuevo-tablero-juego',
  templateUrl: './nuevo-tablero-juego.component.html',
  styleUrls: ['./nuevo-tablero-juego.component.scss'],
})
export class NuevoTableroJuegoComponent implements OnInit {

  @Output() evento = new EventEmitter<string>();
  

  public selecciona_carta = -1; 
  public cartas_pendinetes = true; 
  public tablero =  ['0','0','0','0','0','0','0','0','0','0','0','0','0','0','0','0'] ; 
  public cartas = [];
  public cartas_inicio = [
    '1','2','3','4','5','6','7','8','9','10','11','12','13','14','15','16','17','18','19','20','21','22','23','24','25','26','27','28','29','30','31','32','33','34','35','36','37','38','39','40','41','42','43','44','45','46','47','48','49','50','51','52','53','54'
  ];

  constructor(
    private menuCtrl: MenuController,
    private router: Router,
    public tablerosService: TablerosService,
    private cdRef:ChangeDetectorRef,
    public alertController: AlertController,
  ) {  
    this.recalcularTablero();
  }

  async recalcularTablero(){ 
    this.cartasVacias();
    this.cartas = await this.cartas_inicio.filter((r) =>{
      //Se permite que esté hasta dos veces una carta
      let contadorCarta = 0;
      for( let i = 0 ; i < this.tablero.length ; i++){
        if(r == this.tablero[i]){
          contadorCarta++
        } 
      }
      if(contadorCarta < 2){
        console.log("La carta " + r + " no se repite ");
        return true;
      }else{
        console.log("La carta " + r + " Ya está 2 veces ");
        return false;
      }
      //this.tablero.indexOf(r) == -1;
    });
 }
 async cartasVacias(){
   this.cartas_pendinetes = (this.tablero.indexOf('0') != -1); 
 }

  ngOnInit() {
  }
  ngAfterViewChecked(){ 
    this.cdRef.detectChanges();
  }
  async ngAfterViewInit(){ 
    if(this.tablerosService.idTablero_editar == '' ){
      this.tablero =  ['0','0','0','0','0','0','0','0','0','0','0','0','0','0','0','0'] ;
    }else{
      this.tablero = [];
      let temporal = await this.tablerosService.getCartasTableroEditar();
      this.tablero =  [...temporal];
      await this.recalcularTablero();
    }
   }

  showMenu(){
    console.log("Click menu");
    this.menuCtrl.toggle();
  }
  closeMenu(){
    console.log("Click menu");
    this.menuCtrl.close();
  }

  async guardarTablero(){
    console.log('NuevoTableroComponent | guardarTablero ');
    console.log('this.tablero ',this.tablero);
    if(this.tablerosService.idTablero_editar != ''){
      await this.tablerosService.actualizarTablero(this.tablero);
    }else{
      await this.tablerosService.crearTablero(this.tablero);
    }
    
    this.seleccionarTableros();
  }

  esperarCarta(x){
    if(this.selecciona_carta == x){
      this.selecciona_carta = -1;
    }else{
      this.selecciona_carta = x; 
    } 
  }

  cartaSeleccionada(no){ 
    this.tablero[ this.selecciona_carta ] = no; 
    this.selecciona_carta = -1;
    this.recalcularTablero();
  }
  listaTableros(){ 
    this.evento.emit('selecciona-tablero');
    //this.evento.emit('tableros');
  }
  seleccionarTableros(){ 
    this.evento.emit('selecciona-tablero');
  }

  tableroAlAzar(){
    this.vaciarTablero(); 
    this.llenarAlAzar();
  }
  vaciarTablero(){
    this.tablero =  ['0','0','0','0','0','0','0','0','0','0','0','0','0','0','0','0'] ;  
    this.recalcularTablero();
  }

  async llenarAlAzar(){
    for(let i = 0; i < this.tablero.length; i++){
      if(this.tablero[ i ] == '0'){ 
        this.selecciona_carta = i;
        await this.cartaAzar();  
      } 
    }
  }
  async cartaAzar(){
    let carta = '0';
    do{ 

      let azar = Math.floor(Math.random() * this.cartas.length);
      carta = ''+azar;
      console.log('Posición: ', );
      
    }while( this.tablero.indexOf( carta ) != -1 ); 
    
    this.tablero[ this.selecciona_carta ] = carta; 
    await this.recalcularTablero(); 
    this.selecciona_carta = -1;
  }
  async eliminarTablero(){ 
    await this.tablerosService.eliminarTablero();
    this.listaTableros();
  }
  async presentarAlertaEliminar() {
    const alert = await this.alertController.create({
      cssClass: 'my-custom-class',
      header: 'Alerta', 
      message: '¿Estas seguro de eliminar este tablero?',
      buttons: [{
        text: 'Eliminar',
        role: 'Eliminar',
        handler: () => { 
          this.eliminarTablero();
        }
      },{
        text: 'Cancelar',
        role: 'cancelar',
        handler: () => {
          console.log('presentarAlertaEliminar Cancelado');
        }
      }]
    });

    await alert.present();
  }
}