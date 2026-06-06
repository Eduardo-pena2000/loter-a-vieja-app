import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Tablero } from '../models/tablero.model';
import { JuegoService } from './juego.service';

import { environment } from '../environments/environment';
const base_url = environment.base_url;

@Injectable({
  providedIn: 'root'
})
export class TablerosService {

  tableros: Tablero[] = []; 
  idTablero_editar = "";


  tableros_activos: string[] = []; 
  tablerosDisponibles: number = 4;


  constructor(
    private http: HttpClient, 
  ) {
    this.tableros = this.leerTableros();
  }

  get token(): string {
    return localStorage.getItem('token') || '';
  } 

  public get headers() {
    return {
        headers: {
            'x-token': this.token
        }
    }
  }

  setTablerosActivos( tabDisp: string[] ){
    this.tableros_activos = tabDisp;
  }
  getTablerosActivos(){ 
    return this.tableros_activos;
  }
  maximoTableros(){
    if(this.tableros_activos.length == this.tablerosDisponibles){
      return true;
    }else{
      return false;
    }
  }
  quitarTableroActivo(idTablero: string){
    this.tableros_activos = this.tableros_activos.filter( tableroActivo => tableroActivo != idTablero );
  }
  quitarTableroLista(idTablero: string){
    this.tableros = this.tableros.filter( tableroActivo => tableroActivo.idTablero != idTablero );
  }
  getTablero(idTablero: string){
    return this.tableros.find( tableroActivo => tableroActivo.idTablero == idTablero );
  }

  setTableroEditar( idTablero: string){ 
    this.idTablero_editar = idTablero;
  }
  getCartasTableroEditar(){ 
    let tableros = this.tableros.filter( tablero => this.idTablero_editar == tablero.idTablero );
    let cartas = ['0','0','0','0','0','0','0','0','0','0','0','0','0','0','0','0'] ;
    console.log('tableros', tableros);
    if(tableros.length >= 1){
      cartas = tableros[0].cartas;
    }
    return cartas;
  }
  setTablerosDisponibles( tabDisp: number ){ 
    this.tablerosDisponibles = tabDisp;
  }
  getTablerosDisponibles(){ 
    return this.tablerosDisponibles;
  }
  resetTablerosActivos(){ 
    this.tableros_activos = []; //"1606788675906", "1606709120750", "1606596303241", "1606596299531"
  } 
  getTodosTableros(){ 
    return this.tableros;
  }
  getTablerosRestantes(){ 
    return this.tableros.filter( el => this.tableros_activos.indexOf( el.idTablero ) == -1 );
  }
  consultaTableroActivo(idTablero){ 
    return this.tableros_activos.indexOf( idTablero ) != -1;
  }
  
  agregarTableroLista(idTablero){ 

    this.tableros_activos.push( idTablero );
  }
  actualizarTableros(tableros: Tablero[]){ 
    this.tableros = tableros;
  }
  async guardarTableros(){ 
    await localStorage.setItem('tableros', JSON.stringify(this.tableros) );
  }
  async setTableros(tableros: any[]){
    console.log("Guardando tableros");
    console.log(tableros);
    this.tableros = tableros;
    this.guardarTableros();
  }
  leerTableros(){ 
    return JSON.parse(localStorage.getItem('tableros')) || [];
  }
  borrarTableros(){ 
    localStorage.removeItem('tableros');
  }


  getTablerosJugando(){ 
   return this.tableros.filter( (tablero:Tablero) => { 
    return this.tableros_activos.indexOf(tablero.idTablero) > -1 
   });
  }

  async guardarTablero( cartas:string[] ){
    console.log(this.idTablero_editar+' guardarTablero',cartas);
     if(this.idTablero_editar == ''){
      this.crearTablero( cartas );
     } else{
      this.actualizarTablero( cartas );
     }
  }
  async actualizarTablero( cartas:string[] ){ 
    
    let respuesta = false; 
    await new Promise(( resolver, rechazar ) => {
    this.http.put(`${ base_url }/api/tablero/${ this.idTablero_editar }`, {
      cartas
    }, this.headers ).subscribe( async (resp:any) => {
      console.log(resp); 
      if( resp.ok ){
          for( let i = 0; i < this.tableros.length; i++){
            if(this.tableros[i].idTablero == this.idTablero_editar){
              this.tableros[i].cartas = cartas;
            }
          } 
          await this.guardarTableros();
          this.idTablero_editar = ''; 
          resolver({estatus:"Resuelto OK"});
      }else{
        rechazar("Error al crear el tablero");
      }  
    }, err => {
      console.log("Error", err.error);  
    });  }).then(( msg: any )=>{ 
      respuesta = msg.estatus;
    }).catch( ( msg: any ) => { 
      respuesta = false;
    }); ; 
    return respuesta; 
  } 
  async crearTablero( cartas:string[] ){  
    let respuesta = false; 
    await new Promise(( resolver, rechazar ) => {
      this.http.post(`${ base_url }/api/tablero`, {
        cartas
      }, this.headers ).subscribe( async (resp:any) => {
        console.log('crearTablero resp ',resp); 
        if( resp.ok ){
            await this.tableros.push({idTablero: resp.tablero._id , cartas: resp.tablero.cartas });
            await this.guardarTableros();
            resolver({idTablero: resp.tablero._id});
        }else{
          rechazar("Error al crear el tablero");
        }  
      }, err => {
        console.log("Error", err.error);  
      });    
    }).then(( msg: any )=>{ 
      respuesta = msg.estatus;
    }).catch( ( msg: any ) => { 
      respuesta = false;
    }); ; 
    return respuesta;
  }

  async crearTableroAzar(){ 
    console.log('crearTableroAzar');
      let carta = '0';
      let tablero =  ['0','0','0','0','0','0','0','0','0','0','0','0','0','0','0','0'] ; 
      let cartas_inicio = [
        '1','2','3','4','5','6','7','8','9','10','11','12','13','14','15','16','17','18','19','20','21','22','23','24','25','26','27','28','29','30','31','32','33','34','35','36','37','38','39','40','41','42','43','44','45','46','47','48','49','50','51','52','53','54'
      ]; 
      for(let i = 0; i < tablero.length; i++){ 
        do{  

          let azar = Math.floor(Math.random() * cartas_inicio.length);
          carta = ''+azar;  

        }while( tablero.indexOf( carta ) != -1 ); 
        
        tablero[ i ] = carta;    
      }
      console.log('tablero a crear ',tablero);
      await this.crearTablero( tablero );
      return tablero;
  }

  async usarTablero( idTablero:string ){
    await this.tableros_activos.push(idTablero); 
    return true;
  }
  G

  async eliminarTablero(){
    let respuesta = false;
    if(this.idTablero_editar == ''){
       
     } else{
      await new Promise(( resolver, rechazar ) => {
          this.http.delete(`${ base_url }/api/tablero/${ this.idTablero_editar }`,  this.headers ).subscribe( async (resp:any) => {
            console.log(resp); 
            if( resp.ok ){

              await this.quitarTableroActivo(this.idTablero_editar);
              await this.quitarTableroLista(this.idTablero_editar); 

              await this.guardarTableros();
              this.idTablero_editar = '';
              resolver({ estatus: true});
            }else{
              rechazar({msg:"Error"});
            }  
          }, err => {
            console.log("Error", err.error);  
          });  
      }).then(( msg: any )=>{ 
        respuesta = msg.estatus;
      }).catch( ( msg: any ) => { 
        respuesta = false;
      }); ; 
    }
     return respuesta;
  }
}