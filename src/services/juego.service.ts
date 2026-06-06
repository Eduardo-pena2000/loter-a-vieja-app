 
import { Injectable, EventEmitter, Output  } from '@angular/core';
import { Router } from '@angular/router'; 
import { Socket } from 'ngx-socket-io';
import { JugadorService } from './jugador.service';  
import { CartaTablero } from '../models/cartaTablero.model';
import { ModalController, ToastController } from '@ionic/angular'; 
import { MostrarGanadorComponent } from '../app/components/mostrar-ganador/mostrar-ganador.component';
import { MostrarPerdedorComponent } from '../app/components/mostrar-perdedor/mostrar-perdedor.component'; 
import { Platform } from '@ionic/angular';
import { MostrarGanadoresComponent } from '../app/components/mostrar-ganadores/mostrar-ganadores.component';
import { TablerosService } from './tableros.service';  
import { Tablero } from '../models/tablero.model';


import { NativeAudio } from '@ionic-native/native-audio/ngx';

@Injectable({
  providedIn: 'root'
})
export class JuegoService { 
  constructor( 
    private router: Router,
    private socket: Socket,
    private jugadorService: JugadorService, 
    public modalController: ModalController, 
    private platform: Platform,
    public tablerosService:TablerosService,
    private toastController: ToastController, 
    private nativeAudio: NativeAudio
  ) {
    this.checkStatus();
    this.checkPlatform(); 
   }

  private audioPlayer: HTMLAudioElement = new Audio();
  public socketStatus = false;

  private estatusActualJuego          = "A"; // Si todos estan jugando.
  private _sonidoActivo               = true;// Sonido activo, o no
  private _plataformaNativa           = false;
  private _estatusActualJuego_jugador =  0;  // Cuando entra entre juegos. Se queda 0. Inicia el juego el servidor 1. 
  public estatusSonido                = ''; 
  public IDAudioReproduciendo         = "";

  public tipoJuego                    = "A"; // Modo de victoria
  public totalJuegos                  = "A"; // Juegos a jugar
  public tipoSala                     = "A"; // Publica o privada
  public estatusActualJugador         = "A"; // Listo o no listo, en la sala
  public _tiempoJuego                 = "A"; // El tiempo entre tiradas
  private _idHost                     = "HOST"; // El idSocket del host
  private idSocket                    = "YO"; 

  public _jugadoresSala                = [];
  public maximoJugadoresSala          = 10;
  public numeroJuegoActual            =  0;
  public tablerosDisponibles          =  4;  // El numero de tableros que podras usar en el juego
  public gananciaVip                  =  0;
  public tablerosVIP                  = [];  //Tableros guardados en BD VIP
 
  public cartas_cantadas: string[] = [];     //Cartas que ya salieron
  public tablero_carta: CartaTablero[] = []; //Cartas jugadas con frijol
  public ganadores: any[] = [];
  public sonidosCargados: string[] = [];

  public tiempoInicial : number = 3*10;
  public tiempoRestante: number = 3*10;
  public interval;                            // Variable para el timmer
  public finJuego = false;                    // Al terminar el timer se debe terminar el juego
  public marcarGanador = false;               // Cuando termina el juego, si sale la ventana de ganador o perdedor 
  public mostrandoDialogo = false;            //Variable para no mostrar dos diálogos al mismo tiempo.

  public idSala = 'ABCDE';
  private _tiposJuego = [ 
    { idTipo:'A', nombre:'Normal' },
    { idTipo:'B', nombre:'Pozo' },
    { idTipo:'C', nombre:'4 esquinas' },
    { idTipo:'D', nombre:'Tabla llena' },
    { idTipo:'E', nombre:'7 Loco' },
    { idTipo:'F', nombre:'Cruzada' } ,
    { idTipo:'G', nombre:'2 Loco' } 
  ];
  private _numeroJuegos = [
    { idNumero: 'D', valor:2 },
    { idNumero:'A3', valor:3 },
    { idNumero:'A4', valor:4 },
    { idNumero: 'A', valor:5 },
    { idNumero:'A6', valor:6 },
    { idNumero:'A7', valor:7 },
    { idNumero:'A8', valor:8 },
    { idNumero:'A9', valor:9 },
    { idNumero: 'B',  valor:10 },
    { idNumero:'B11', valor:11 },
    { idNumero:'B12', valor:12 },
    { idNumero:'B13', valor:13 },
    { idNumero:'B14', valor:14 },
    { idNumero: 'C',  valor:15 },
    { idNumero:'C16', valor:16 }, 
    { idNumero: 'D17', valor:17 },
    { idNumero: 'D18', valor:18 },
    { idNumero: 'D19', valor:19 },
    { idNumero: 'D20', valor:20 },
    { idNumero: 'D21', valor:21 },
    { idNumero: 'D22', valor:22 },
    { idNumero: 'D23', valor:23 },
    { idNumero: 'D24', valor:24 },
    { idNumero: 'D25', valor:25 },
    { idNumero: 'D26', valor:26 },
    { idNumero: 'D27', valor:27 },
    { idNumero: 'D28', valor:28 },
    { idNumero: 'D29', valor:29 },
    { idNumero: 'D30', valor:30 },
    { idNumero: 'D31', valor:31 },
    { idNumero: 'D32', valor:32 },
    { idNumero: 'D33', valor:33 },
    { idNumero: 'D34', valor:34 },
    { idNumero: 'D35', valor:35 },
    { idNumero: 'D36', valor:36 },
    { idNumero: 'D37', valor:37 },
    { idNumero: 'D38', valor:38 },
    { idNumero: 'D39', valor:39 },
    { idNumero: 'D40', valor:40 },
    { idNumero: 'D41', valor:41 },
    { idNumero: 'D42', valor:42 },
    { idNumero: 'D43', valor:43 },
    { idNumero: 'D44', valor:44 },
    { idNumero: 'D45', valor:45 },
    { idNumero: 'D46', valor:46 },
    { idNumero: 'D47', valor:47 },
    { idNumero: 'D48', valor:48 },
    { idNumero: 'D49', valor:49 },
    { idNumero: 'D50', valor:50 },
    { idNumero: 'D51', valor:51 },
    { idNumero: 'D52', valor:52 },
    { idNumero: 'D53', valor:53 },
    { idNumero: 'D54', valor:54 },
    { idNumero: 'D55', valor:55 },
    { idNumero: 'D56', valor:56 },
    { idNumero: 'D57', valor:57 },
    { idNumero: 'D58', valor:58 },
    { idNumero: 'D59', valor:59 },
    { idNumero: 'D60', valor:60 },
    { idNumero: 'D61', valor:61 },
    { idNumero: 'D62', valor:62 },
    { idNumero: 'D63', valor:63 },
    { idNumero: 'D64', valor:64 },
    { idNumero: 'D65', valor:65 },
    { idNumero: 'D66', valor:66 },
    { idNumero: 'D67', valor:67 },
    { idNumero: 'D68', valor:68 },
    { idNumero: 'D69', valor:69 },
    { idNumero: 'D70', valor:70 },
    { idNumero: 'D71', valor:71 },
    { idNumero: 'D72', valor:72 },
    { idNumero: 'D73', valor:73 },
    { idNumero: 'D74', valor:74 },
    { idNumero: 'D75', valor:75 },
    { idNumero: 'D76', valor:76 },
    { idNumero: 'D77', valor:77 },
    { idNumero: 'D78', valor:78 },
    { idNumero: 'D79', valor:79 },
    { idNumero: 'D80', valor:80 },
    { idNumero: 'D81', valor:81 },
    { idNumero: 'D82', valor:82 },
    { idNumero: 'D83', valor:83 },
    { idNumero: 'D84', valor:84 },
    { idNumero: 'D85', valor:85 },
    { idNumero: 'D86', valor:86 },
    { idNumero: 'D87', valor:87 },
    { idNumero: 'D88', valor:88 },
    { idNumero: 'D89', valor:89 },
    { idNumero: 'D90', valor:90 },
    { idNumero: 'D91', valor:91 },
    { idNumero: 'D92', valor:92 },
    { idNumero: 'D93', valor:93 },
    { idNumero: 'D94', valor:94 },
    { idNumero: 'D95', valor:95 },
    { idNumero: 'D96', valor:96 },
    { idNumero: 'D97', valor:97 },
    { idNumero: 'D98', valor:98 },
    { idNumero: 'D99', valor:99 },
    { idNumero: 'D100', valor:100 }
  ];
  private _segundosJuegos = [
    { idTiempo:'A', valor:5 },
    { idTiempo:'F', valor:8 },
    { idTiempo:'B', valor:10 },
    { idTiempo:'C', valor:15 },
    { idTiempo:'D', valor:20 },
    { idTiempo:'E', valor:-1 },
  ];
  private _tiposSala = [
    {   idTipoSala:'A', 
        valor:'Privada',
        img:'../../assets/images/SVG/button-red.svg',
    },
    { 
        idTipoSala:'B', 
        valor:'Pública',
        img:'../../assets/images/SVG/button-green.svg',
    }, 
  ];
  private _estatusJugador = [
    {   
        idEstatusJugador:'A', 
        valor:'¡No estoy listo!',
        img: '../../assets/images/SVG/button-red.svg',
    },
    { 
        idEstatusJugador:'B', 
        valor:'¡Ya estoy listo!',
        img: '../../assets/images/SVG/button-green.svg',
    }, 
  ];  
  private _estatusJuego = [
    {   
        idEstatus:'A', 
        valor:'Esperando',
    },
    { 
        idEstatus:'B', 
        valor:'Jugando',
    }, 
    { 
        idEstatus:'C', 
        valor:'Terminado',
    }, 
  ];  
  private _cartasJuego = [
    {
      idCarta: '1',
      nombre: 'El gallo',
      audio: '1.mp3'
    },
    {
      idCarta: '2',
      nombre: 'El diablito',
      audio: '2.mp3'
    },
    {
      idCarta: '3',
      nombre: 'La dama',
      audio: '3.mp3'
    },
    {
      idCarta: '4',
      nombre: 'El catrin',
      audio: '4.mp3'
    },
    {
      idCarta: '5',
      nombre: 'El paraguas',
      audio: '5.mp3'
    },
    {
      idCarta: '6',
      nombre: 'La sirena',
      audio: '6.mp3'
    },
    {
      idCarta: '7',
      nombre: 'La escalera',
      audio: '7.mp3'
    },
    {
      idCarta: '8',
      nombre: 'La botella',
      audio: '8.mp3'
    },
    {
      idCarta: '9',
      nombre: 'El barril',
      audio: '9.mp3'
    },
    {
      idCarta: '10',
      nombre: 'El árbol',
      audio: '10.mp3'
    },
    {
      idCarta: '11',
      nombre: 'El melón',
      audio: '11.mp3'
    },
    {
      idCarta: '12',
      nombre: 'El valiente',
      audio: '12.mp3'
    },
    {
      idCarta: '13',
      nombre: 'El gorrito',
      audio: '13.mp3'
    },
    {
      idCarta: '14',
      nombre: 'La muerte',
      audio: '14.mp3'
    },
    {
      idCarta: '15',
      nombre: 'La pera',
      audio: '15.mp3'
    },
    {
      idCarta: '16',
      nombre: 'La bandera',
      audio: '16.mp3'
    },
    {
      idCarta: '17',
      nombre: 'El bandolón',
      audio: '17.mp3'
    },
    {
      idCarta: '18',
      nombre: 'El violoncello',
      audio: '18.mp3'
    },
    {
      idCarta: '19',
      nombre: 'La garza',
      audio: '19.mp3'
    },
    {
      idCarta: '20',
      nombre: 'El pájaro',
      audio: '20.mp3'
    },
    {
      idCarta: '21',
      nombre: 'La mano',
      audio: '21.mp3'
    },
    {
      idCarta: '22',
      nombre: 'La bota',
      audio: '22.mp3'
    },
    {
      idCarta: '23',
      nombre: 'La luna',
      audio: '23.mp3'
    },
    {
      idCarta: '24',
      nombre: 'El cotorro',
      audio: '24.mp3'
    },
    {
      idCarta: '25',
      nombre: 'El borracho',
      audio: '25.mp3'
    },
    {
      idCarta: '26',
      nombre: 'El negrito',
      audio: '26.mp3'
    },
    {
      idCarta: '27',
      nombre: 'El corazón',
      audio: '27.mp3'
    },
    {
      idCarta: '28',
      nombre: 'La sandia',
      audio: '28.mp3'
    },
    {
      idCarta: '29',
      nombre: 'El tambor',
      audio: '29.mp3'
    },
    {
      idCarta: '30',
      nombre: 'El camarón',
      audio: '30.mp3'
    },
    {
      idCarta: '31',
      nombre: 'Las jaras',
      audio: '31.mp3'
    },
    {
      idCarta: '32',
      nombre: 'El músico',
      audio: '32.mp3'
    },
    {
      idCarta: '33',
      nombre: 'La araña',
      audio: '33.mp3'
    },
    {
      idCarta: '34',
      nombre: 'El soldado',
      audio: '34.mp3'
    },
    {
      idCarta: '35',
      nombre: 'La estrella',
      audio: '35.mp3'
    },
    {
      idCarta: '36',
      nombre: 'El cazo',
      audio: '36.mp3'
    },
    {
      idCarta: '37',
      nombre: 'El mundo',
      audio: '37.mp3'
    },
    {
      idCarta: '38',
      nombre: 'El apache',
      audio: '38.mp3'
    },
    {
      idCarta: '39',
      nombre: 'El nopal',
      audio: '39.mp3'
    },
    {
      idCarta: '40',
      nombre: 'El alacran',
      audio: '40.mp3'
    },
    {
      idCarta: '41',
      nombre: 'La rosa',
      audio: '41.mp3'
    },
    {
      idCarta: '42',
      nombre: 'La calavera',
      audio: '42.mp3'
    },
    {
      idCarta: '43',
      nombre: 'La campana',
      audio: '43.mp3'
    },
    {
      idCarta: '44',
      nombre: 'El cantarito',
      audio: '44.mp3'
    },
    {
      idCarta: '45',
      nombre: 'El venado',
      audio: '45.mp3'
    },
    {
      idCarta: '46',
      nombre: 'El sol',
      audio: '46.mp3'
    },
    {
      idCarta: '47',
      nombre: 'La corona',
      audio: '47.mp3'
    },
    {
      idCarta: '48',
      nombre: 'La chalupa',
      audio: '48.mp3'
    },
    {
      idCarta: '49',
      nombre: 'El pino',
      audio: '49.mp3'
    },
    {
      idCarta: '50',
      nombre: 'El pescado',
      audio: '50.mp3'
    },
    {
      idCarta: '51',
      nombre: 'La palma',
      audio: '51.mp3'
    },
    {
      idCarta: '52',
      nombre: 'La maceta',
      audio: '52.mp3'
    },
    {
      idCarta: '53',
      nombre: 'El arpa',
      audio: '53.mp3'
    },
    {
      idCarta: '54',
      nombre: 'La rana',
      audio: '54.mp3'
    }
  ];

  /*-------------INICIO FUNCIONES INFORMATIVAS-------------------*/
  get tiposJuego(){
    return this._tiposJuego;
  }
  get idHost(){
    return this._idHost;
  }
  get segundosJuegos(){
    return this._segundosJuegos;
  }
  get sonidoActivo(){
    return this._sonidoActivo;
  }
  get numeroJuegos(){
    return this._numeroJuegos;
  }
  get tiposSala(){
    return this._tiposSala;
  }
  get estatusJugador(){
    return this._estatusJugador;
  }
  get estatusJuego(){
    return this._estatusJuego;
  }
  get tiempoJuego(){
    return this._tiempoJuego;
  }
  get cartasJuego(){
    return this._cartasJuego;
  }
  
  get jugadoresSala(){
    return this._jugadoresSala;
  } 
  get noJugadoresSala(){
    return this._jugadoresSala.length;
  }
  get estatusActualJugador_juego(){
    return this._estatusActualJuego_jugador;
  }
  get nombreTiposJuegos(){  
    let result = this._tiposJuego.find(tipoJuego => {
      return tipoJuego.idTipo === this.tipoJuego;
    });
    return result.nombre;
  }
  getNombreTipoJuegos(idTipo:string){  
    let result = this._tiposJuego.find(tipoJuego => {
      return tipoJuego.idTipo === idTipo;
    });
    return result.nombre;
  }
  get nombreNumeroJuegos(){ 
    let result = this._numeroJuegos.find(numeroJuegos => {
      return numeroJuegos.idNumero === this.totalJuegos;
    });
    if(!result){
      return this._numeroJuegos[0].valor;
    }
    return result.valor;
  }
  get valorTipoSala(){ //PUB O PRIV
    let result = this._tiposSala.find(tipoSala => {
      return tipoSala.idTipoSala == this.tipoSala;
    });
    return result || this._tiposSala[1];
  }
  getTipoSala(tipoSala){
    let result = this._tiposSala.find(tsala => {
      return tsala.idTipoSala === tipoSala;
    });
    return result;
  }
  get valorEstatusJugador(){ 
    let result = this._estatusJugador.find(estatusJugador => {
      return estatusJugador.idEstatusJugador === this.estatusActualJugador;
    });
    return result;
  }
  get valorEstatusJuego(){ 
    let result = this._estatusJuego.find(estatusJuego => {
      return estatusJuego.idEstatus === this.estatusActualJuego;
    });
    return result;
  }
  get valorTiempoJuego(){ 
    let result = this._segundosJuegos.find(tiempoJuego => {
      return tiempoJuego.idTiempo === this._tiempoJuego;
    }); 
    return result;
  }
  getNombreTiempoJuego(idTiempo){ 
    let result = this._segundosJuegos.find(tiempoJuego => {
      return tiempoJuego.idTiempo === idTiempo;
    }); 
    if(result.valor == -1){
      return "Manual"
    }
    return result.valor + " segundos";
  }
  getDatosCarta(idCarta:string){ 
    //console.log('JuegoService | getDatosCarta');
    let result = this._cartasJuego.find(cartaJuego => {
      return cartaJuego.idCarta === idCarta;
    });
    return result;
  }
  esHost(){
    if( this.idHost == this.idSocket ){
      return true;
    }else{
      return false;
    }
  }
  tiempoRestanteString(){
    return (this.tiempoRestante/10).toFixed(1);
  }
  getTiempoJuego(){
    console.log('getTiempoJuego');
    return this.valorTiempoJuego.valor;
  }
  getClaveTirada( tirada: number){ 
      let result: any = this._numeroJuegos.find(numeroJuegos => {
        return numeroJuegos.valor === tirada;
      });
      return result.idNumero;
  } 
  eresGanador(){
    return this.marcarGanador;
  }  
  setSoyGanador(){
    this.marcarGanador = true;
  }
  resetSoyGanador(){
    this.marcarGanador = false;
  }
  maximoTableros(){
    if(this.tablerosService.tableros_activos.length == this.tablerosDisponibles){
      return true;
    }else{
      return false;
    }
  }
  getTablerosDisponibles(){
    return this.tablerosDisponibles;
  }
  setJuegoActivo(){
    this._estatusActualJuego_jugador = 1;
  }
  setJuegoInactivo(){
    this._estatusActualJuego_jugador = 0;
  }
  getJuegoActivo(){
    return this._estatusActualJuego_jugador; 
  }
  setPartidaActual( noPartida: number){
    this.numeroJuegoActual = noPartida; 
  }
  setTiempoJuego(tiempo: string){
    this._tiempoJuego = tiempo;
  }
  setTotalJuegos(totalJuegos: string){
    this.totalJuegos = totalJuegos;
  }
  setTipoVictoria(tipoVictoria:string){
    this.tipoJuego = tipoVictoria;
  }
  guardarToken(token: string){
    if( token.length > 5){
      this.jugadorService.guardarLocalStorage( token );  
    }
  }
  setJugadoresSala(jugadores: any[]){
    this._jugadoresSala = jugadores;
  }
  setGanadores(ganadores){
    this.ganadores = ganadores;
  }
  setHost(idHost){
    this._idHost = idHost;
  }
  setGananciaVIP(ganancia: number){
    this.gananciaVip = ganancia;
  }
  async setTablerosVIP(arregloTableros: string[],todosLosTableros: Tablero[] ){
    this.tablerosVIP = arregloTableros;
    this.tablerosService.tableros_activos = arregloTableros;
    console.log("Estableciendo tableros");
    console.log(arregloTableros);

    if(todosLosTableros != []){
      console.log('todosLosTableros');
      console.log(todosLosTableros);
      await this.tablerosService.setTableros( todosLosTableros ); 
    }
    
  }
  getGananciaVIP(){
    return this.gananciaVip;
  }
  getGananciasPartida() {
    let idJugador = this.jugadorService.getIdJugador();
    let ganancias = 0; 

    let partidasGanadas = [];
 
    let misGanadas = this.ganadores.filter( ganador => { 
      if(ganador.idJugador == idJugador){ 
        if(!partidasGanadas.includes(ganador.tirada)){
          partidasGanadas.push(ganador.tirada); 
          ganancias += (ganador.montoTirada / this.getGanadoresTirada(ganador.tirada).ganadores);
        }
        return true;
      }else{
        return false;
      }
    });  
    return ganancias;
  }
  getGanadoresTirada(noTirada: number) {
    let ganadores = 0;
    let idsGanadores = []; 
    for(let i = 0; i < this.ganadores.length; i++){
      if(this.ganadores[i].tirada == noTirada){
        let idGanador = this.ganadores[i].idJugador;
        
        if(!idsGanadores.includes( idGanador ) ){
          ganadores++;
          idsGanadores.push( idGanador );
        }
      }
    }
    if(ganadores < 1){
      ganadores = 1;
    } 
    return { ganadores, idsGanadores };
  }
  getHistoriaGanancias(){ 
    this.socket.emit('get-ganancias-jugador', { }, ( datosServer ) => {  
      console.log(datosServer);
    }); 
  }
  /*-------------FIN FUNCIONES INFORMATIVAS-------------------*/

  /*-------------INICIO FUNCIONES HOST-------------------*/
  
  async emitTerminarPartida( ){
    console.log('emitTerminarPartida ');
    this.socket.emit('terminar-partida', { }, ( datosServer ) => {  
      if( datosServer.estatus ){
        this.setGanadores(datosServer.ganadores);
        this.mostrarDialogoJuego(); 
        this.guardarToken(datosServer.token);  
        console.log("Se termina la partida");
        console.log('Ganadores: ', this.ganadores );
      }
    });
  }
  async emitTerminarJuego( ){
    console.log('emitTerminarJuego ');

    if( this.numeroJuegoActual < this.nombreNumeroJuegos ){
      console.log("Se acabo el TURNO");
      this.socket.emit('terminar-juego', { }, ( datosServer ) => {
        console.log('terminar-juego', datosServer);
        
        if( datosServer.estatus ){ 
          this.terminarJuego();
          this.setGanadores(datosServer.ganadores); 
          this.mostrarDialogoJuego(); 
          this.guardarToken(datosServer.token); 

          console.log('Ganadores: ', this.ganadores ); 
        }
      });
    }else{
      console.log("Se acabaron los juegos. Se termina partida");
      this.emitTerminarPartida();
    }
  }
  async emitirReiniciar(){
    console.log('emitirReiniciar ');
    this.socket.emit('reiniciar-partida', {  }, async ( datosServer ) => {  
      if( datosServer.estatus){ 
        console.log("Se reinicio correctamente");
      }else{
        console.log("Error al reiniciar");
      }
    });
  }
  async getInfoSala(){
    console.log('emitirGetGananciaVIP ');
    this.socket.emit('get-info-sala', {  }, async ( datosServer ) => {  
      if( datosServer.estatus){ 
        this.setGananciaVIP(datosServer.gananciaVip);
        this.setGanadores(datosServer.ganadores);
        console.log("Se recibio la info correctamente ",datosServer);
      }else{
        console.log("Error al traer ganancias vip");
      }
    });
  }
  
  async emitGetJugadoresSala(){
    console.log('emitGetJugadoresSala '); 
      this.socket.emit('get-jugadores-sala', {  }, async ( datosServer ) => {  
        if( datosServer.estatus){ 
          this.setJugadoresSala( datosServer.jugadores)
          console.log( "Se reinicio correctamente" ); 
        }else{
          console.log( "Error al reiniciar" ); 
        }
      }); 

  } 
  async marcarFinJuego(){
    console.log('marcarFinJuego');
    clearInterval( this.interval );
    this.setJuegoInactivo();  
    this.emitTerminarJuego(); 
    this.reiniciarJuegoTurno();
    this.permitirIniciar();
    this.reiniciarCartasCantadas();
    this.reiniciarFichasTablero();
    console.log(this.getGananciasPartida());
  }
  marcarFinJuegoJugador(){
    console.log('marcarFinJuegoJugador');
    clearInterval( this.interval ) 
    this.setJuegoInactivo();
    this.reiniciarJuegoTurno();
    this.permitirIniciar();
    this.reiniciarCartasCantadas();
    this.reiniciarFichasTablero();
    //this.resetSoyGanador();
    console.log(this.getGananciasPartida());
  }
  getCarta() {
    console.log('getCarta');
    return this.listen('escuchar-carta');
  }

  /*------------------FIN FUNCIONES HOST-----------------*/
  /*-------------INICIO FUNCIONES SALA-------------------*/
  cambiarEstatusJugador(){ 
    console.log("JuegoService | cambiarEstatusJugador ");
    let estatusJugador = this.estatusActualJugador;
    if(estatusJugador ===  'A'){ 
      estatusJugador =  'B';
    }else{ 
      estatusJugador =  'A';
    }  
    this.socket.emit('estatus-jugador', { estatusActualJugador :estatusJugador }, ( datosServer ) => {  
      if( datosServer.estatus){ 
        this.estatusActualJugador = datosServer.estatusActualJugador;
        this._jugadoresSala = datosServer.jugadores;
      } 
    });
  }
  marcarSalaEspera(){
    console.log("JuegoService | marcarSalaEspera ");
    this.setJuegoInactivo();
    this.reiniciarCartasCantadas();
    this.permitirIniciar();
    clearInterval( this.interval );
  }
  marcarInicioJuego(){
    console.log("JuegoService | marcarInicioJuego ");
    this.socket.emit('iniciar-juego', {  }, async ( datosServer ) => {
      console.log("JuegoService | marcarInicioJuego ", datosServer);
      if( datosServer.estatus ){
        
        //Pre-carga tableros. Si no tienes, te crea uno.
        await this.validarSiTenemosTableroDisponible();
        
        //Descuenta monedas por iniciar.
        this.guardarToken(datosServer.token);
        //Marca partida activa.
        this.setJuegoActivo();
        this.setPartidaActual(datosServer.noPartida);
        this.reiniciarJuegoTurno(); 
        this.resetSoyGanador();
        this.reiniciarCartasCantadas();  
        this.reiniciarFichasTablero();
        this.reiniciarCartasCantadas(); 
      }else{
        if(datosServer.noPartida > 0){
          console.log("Reiniciar juego");
        }
        this.setJuegoInactivo(); 
      }
    });
  }
  expulsarJugador( idSocketJugador:string ){
    console.log('juegoService - expulsarJugador');
    this.socket.emit('expulsar-jugador', { idSocketJugador:idSocketJugador }, ( datosServer ) => {  
      if( datosServer.estatus){  
        console.log( "Expulsado" ); 
        this.setJugadoresSala(datosServer.jugadores);
      }else{ 
        console.log( "No expulsado" ); 
      }
    });
  } 
  abandonarPartida(){ 
    this.desconectarPartida(); 
    this.router.navigate(['/home']);
  }
  sacarCartaAleatoria(){
    console.log('sacarCartaAleatoria');
    let cartasFaltantes = this.cartasJuego.filter( carta => !this.cartas_cantadas.includes( carta.idCarta ));
    let cartasDesordenadas = this.mezclar( cartasFaltantes );
    if( cartasDesordenadas.length >= 1 ){
      this.emitirCarta( cartasDesordenadas[0].idCarta );
    }else{
      this.terminarJuego();
    }
  }
  async emitirCarta( idCarta:string ){
    console.log('sacarCarta ',idCarta);
    this.socket.emit('sacar-carta', { idCarta:idCarta }, async ( datosServer ) => {  
      if( datosServer.estatus){ 
        this.sacarCarta( idCarta );
      } 
    });
  }
  async sacarCarta( idCarta:string ){  
      this.reproducirSonido(idCarta);
      await this.cartas_cantadas.unshift(idCarta);
  }
  
async crearSala(tipoJuego:string, totalJuegos:string, tipoSala:string, tiempoJuego: string){
    
  console.log('JuegoService | crearSala');
  let payload = {
    tipoSala,
    tiempoCarta: tiempoJuego,
    tipoJuego,
    totalTiradas: totalJuegos, 
    nombre: this.jugadorService.getNombreJugador(), 
    idJugador: this.jugadorService.getIdJugador(), 
  };
  await this.socket.emit('crear-sala', payload, ( datosServer ) => {
    let respuesta = datosServer.partida;
    console.log('Respuesta crear sala ', respuesta); 
    this.idSala = respuesta.idPartida;

    this.tipoJuego            = respuesta.tipoJuego; 
    this.totalJuegos          = respuesta.totalTiradas;
    this.tipoSala             = respuesta.tipoSala;
    this._tiempoJuego         = respuesta.tiempoCarta;
    this.setHost(respuesta.idSocketHost);
    this.tablerosDisponibles  = respuesta.tablerosDisponibles;

    this._jugadoresSala   = respuesta.jugadores;
 
    this.marcarSalaEspera();  
    this.resetTablerosActivos();
    this.setGanadores([]);
    this.router.navigate(['/new-free-room']); 

  });

}
async cargarSalaVIP(idSala:string){ 
  console.log('JuegoService | cargarSalaVIP');  
  
  if(idSala.length >= 8){
    this.idSala = await idSala;
    this.marcarSalaEspera(); 
    let respuesta = await this.cargarSalaVIPPromesa(idSala); 

    return respuesta; 
  }else{
    
    return {
      estatus: false,
      inscrito: false
    };
  } 
}
async cargarSala(idSala:string){ 
  console.log('JuegoService | cargarSala');  
  
  if(idSala.length == 6){
    this.idSala = await idSala;
    this.marcarSalaEspera();
    let respuesta = await this.cargarSalaPromesa(idSala); 

    return respuesta.respuesta; 
  }else{
    return false;
  } 
}
async cargarSalaPromesa(idSala:string){
  console.log("JuegoService | cargarSalaPromesa " );  
  let respuesta = false; 
  let payload = {
    nombre: this.jugadorService.getNombreJugador(),
    idJugador: this.jugadorService.getIdJugador(),
    idPartida: idSala,
  };
  //Como la respuesta la obtenemos del socket y necesitamos devolverla.
  //Un async no es suficiente. Necesitamos una promesa.
  await new Promise(( resolver, rechazar ) => { 
    this.socket.emit('ingresar-sala', payload, ( datosServer ) => {   console.log("JuegoService | cargarSala | emit ingresar-sala - ", datosServer );
      if( datosServer.estatus ){ 
        let respuesta = datosServer.partida;
        console.log('Respuesta ingresar sala ', respuesta); 
        this.idSala = respuesta.idPartida;

        this.tipoJuego            = respuesta.tipoJuego; 
        this.totalJuegos          = respuesta.totalTiradas;
        this.tipoSala             = respuesta.tipoSala;
        this._tiempoJuego         = respuesta.tiempoCarta;
        this.setHost(respuesta.idSocketHost);
        this.setGanadores([]);
        this.tablerosDisponibles  = respuesta.tablerosDisponibles;
        //this.resetTablerosActivos(); 
        this.tablerosService.tableros_activos = datosServer.tablerosSeleccionados;
        console.log();

        this._jugadoresSala   = respuesta.jugadores; 

        this.reiniciarCartasCantadas();
      }else{
        console.log("Error al ingresar la sala.");
      }
      resolver({
        estatus: datosServer.estatus
      });
    }); 
  }).then(( msg: any )=>{ 
    respuesta = msg.estatus;
  }).catch( ( msg: any ) => { 
    respuesta = false;
  });  
  return { respuesta };
}
async cargarSalaVIPPromesa(idSala:string) {
  console.log("JuegoService | cargarSalaVIPPromesa " );  
  let respuesta; 
  let payload = {
    nombre: this.jugadorService.getNombreJugador(),
    idJugador: this.jugadorService.getIdJugador(),
    idPartida: idSala,
  };
  this.setTablerosVIP([],[]);
  //Como la respuesta la obtenemos del socket y necesitamos devolverla.
  //Un async no es suficiente. Necesitamos una promesa.
  let resp = await new Promise(( resolver, rechazar ) => { 
    this.socket.emit('ingresar-sala-VIP', payload, ( datosServer ) => {
      
      console.log("JuegoService | cargarSala | emit ingresar-sala-VIP - ", datosServer );

      if( datosServer.estatus ){ 
        let respuesta = datosServer.partida;

        console.log('datosServer ', datosServer); 
        console.log('Respuesta ingresar sala ', respuesta); 

        this.idSala = respuesta.idPartida;

        this.tipoJuego            = respuesta.tipoJuego; 
        this.totalJuegos          = respuesta.totalTiradas;
        this.tipoSala             = respuesta.tipoSala;
        this._tiempoJuego         = respuesta.tiempoCarta;
        this.setHost(respuesta.idSocketHost);
        this.tablerosDisponibles  = respuesta.tablerosDisponibles; 
        this.tablerosService.tableros_activos = datosServer.tablerosSeleccionados;  

        console.log("Registrar tableros VIP : ");  
        console.log(datosServer.tablerosRegistrados);
        console.log("Registrar tableros tablerosCompletos : ");  
        console.log(datosServer.tablerosCompletos);
        
        let tablerosTemp = datosServer.tablerosCompletos  as Tablero[];

        console.log("As Tablero");
        console.log(datosServer.tablerosCompletos);

        this.setTablerosVIP( datosServer.tablerosRegistrados , tablerosTemp );

        this._jugadoresSala   = respuesta.jugadores; 
        this.setGanadores([]);
        ///this.resetTablerosActivos();
        this.reiniciarCartasCantadas();
        
      }else{
        console.log("Sala inactiva");
        console.log(datosServer);
        this.tablerosDisponibles  = datosServer.tablerosDisponibles; 

        if(datosServer.inscrito){
          console.log("Inscrito");
        }
        console.log("Error: " + datosServer.msg); 
        this.setTablerosVIP( datosServer.tablerosRegistrados, datosServer.tablerosCompletos);
        return rechazar({
          estatus: false,
          inscrito: datosServer.inscrito,
          msg: datosServer.msg
        });
      } 
      //this.setTablerosVIP([],[]);
      return resolver({
        estatus: datosServer.estatus,
        inscrito: datosServer.inscrito,
        msg: 'No estatus'
      });
    }); 
  }).then(r => { respuesta = r;}).catch(r => { respuesta = r;});  
  return respuesta;
}
async cambiarTipoSala(){
  console.log("JuegoService | cambiarTipoSala ");
  let tipoSala = 'A';
  if(this.tipoSala ===  'A'){  
    tipoSala =  'B';
  }
  let payload = {
    tipoSala, 
  };
  await this.socket.emit('actualizar-tipo-sala', payload, ( datosServer ) => {  
    this.tipoSala = datosServer.tipoSala; 
    console.log("JuegoService | cambiarTipoJuego | actualizar-tipo-sala - ", datosServer.tipoSala );
  });
}
async cambiarTipoJuego( tipoJuego ){ 
  console.log("JuegoService | cambiarTipoJuego ", tipoJuego );
  let payload = {
    tipoJuego, 
  };
  await this.socket.emit('actualizar-tipo-juego', payload, ( datosServer ) => {  
    this.tipoJuego = datosServer.tipoJuego; 
    console.log("JuegoService | cambiarTipoJuego | actualizar-tipo-juego - ", datosServer.tipoJuego );
  });
  
}
async cambiarTiempoJuego( tiempoJuego ){ 
  console.log("JuegoService | cambiarTiempoJuego ", tiempoJuego ); 
  let payload = {
    tiempoJuego, 
  };
  await this.socket.emit('actualizar-tiempo-juego', payload, ( datosServer ) => {   
    console.log("JuegoService | cambiarTiempoJuego | actualizar-tiempo-juego - ", datosServer);
    this._tiempoJuego =  datosServer.tiempoJuego;  
  });
}

async cambiarGananciaJuego( ganancia ){ 
  console.log("JuegoService | cambiarGananciaJuego ", ganancia ); 
  let payload = {
    ganancia, 
  }; 
  await this.socket.emit('actualizar-ganancia-juego', payload, ( datosServer ) => {   
    console.log("JuegoService | cambiarGananciaJuego | actualizar-ganancia-juego - ", datosServer);
    this.gananciaVip =  datosServer.ganancia;  
  });
}
async desconectarPartida( ){ 
  console.log("JuegoService | desconectarPartida " );  
  clearInterval( this.interval );
  this.reiniciarCartasCantadas();
  this.resetTablerosActivos();

  await this.socket.emit('desconectar-juego', {}, ( datosServer ) => {   
    console.log("JuegoService | cambiarTiempoJuego | desconectar-juego - ", datosServer); 
  });
}
async validarGanador( idTablero: string ){ 
  console.log("juegoService | validarGanador", idTablero);
  this.socket.emit('validar-ganador', { idTablero:idTablero, token: this.jugadorService.token }, ( datosServer ) => {  
    if( datosServer.estatus ){ 
      console.log( "VICTORIA" );
      this.terminarTiempo();
      this.setSoyGanador();
      this.terminarJuego(); 
      if(!this.esHost()){
        //this.mostrarDialogoJuego();
      }
    }else{
      this.resetSoyGanador(); 
      console.log( "NO VICTORIA" ); 
      this.mensajeAlerta(datosServer.mensaje );
    }
  });
}
  /*---------------FIN FUNCIONES SALA--------------------*/
  /*-------------INICIO FUNCIONES TABLERO-------------------*/
  validaCartaTablero( idTablero:string, idCarta:string ): boolean{
    for(var i = 0; i < this.tablero_carta.length; i++) {
      if (this.tablero_carta[i].idTablero == idTablero && this.tablero_carta[i].idCarta == idCarta) {
          return true;
      }
    } 
    return false;
  }
  verConsolaCartaTablero( valor: any){
    if( valor ){
      return 'X'
    }else{
      return '-'
    }
  }
  validarTablero( tablero: Tablero ){
    let cartas: string[] = tablero.cartas;
    let idTablero = tablero.idTablero;
    let cartasGanadoras: number[] = [];

    console.log('validarTablero | cartas_cantadas: ' ,this.cartas_cantadas);
    console.log('validarTablero | tablero: ', tablero); 
    console.log('validarTablero | tipoSala: ', this.tipoSala); 

    console.log( this.verConsolaCartaTablero(this.validaCartaTablero( idTablero, cartas[0] )) +'|'+ this.verConsolaCartaTablero(this.validaCartaTablero( idTablero, cartas[1] )) +'|'+ this.verConsolaCartaTablero(this.validaCartaTablero( idTablero, cartas[2] ))+'|'+ this.verConsolaCartaTablero(this.validaCartaTablero( idTablero, cartas[3] )) );
    console.log( this.verConsolaCartaTablero(this.validaCartaTablero( idTablero, cartas[4] )) +'|'+ this.verConsolaCartaTablero(this.validaCartaTablero( idTablero, cartas[5] )) +'|'+ this.verConsolaCartaTablero(this.validaCartaTablero( idTablero, cartas[6] ))+'|'+ this.verConsolaCartaTablero(this.validaCartaTablero( idTablero, cartas[7] )) );
    console.log( this.verConsolaCartaTablero(this.validaCartaTablero( idTablero, cartas[8] )) +'|'+ this.verConsolaCartaTablero(this.validaCartaTablero( idTablero, cartas[9] )) +'|'+ this.verConsolaCartaTablero(this.validaCartaTablero( idTablero, cartas[10] ))+'|'+ this.verConsolaCartaTablero(this.validaCartaTablero( idTablero, cartas[11] )) );
    console.log( this.verConsolaCartaTablero(this.validaCartaTablero( idTablero, cartas[12] )) +'|'+ this.verConsolaCartaTablero(this.validaCartaTablero( idTablero, cartas[13] )) +'|'+ this.verConsolaCartaTablero(this.validaCartaTablero( idTablero, cartas[14] )) +'|'+ this.verConsolaCartaTablero(this.validaCartaTablero( idTablero, cartas[15] )) );

    let respuesta = false;

    switch( this.tipoJuego ){
            case 'A': // NORMAL
            console.log('Validar victoria - normal');
            //Verticales
            if( this.validaCartaTablero( idTablero, cartas[0] )  && this.validaCartaTablero( idTablero, cartas[4] )  && this.validaCartaTablero( idTablero, cartas[8] )  && this.validaCartaTablero( idTablero, cartas[12] )  ){
                respuesta = true;
                console.log('A - Verticales - 0,4,8,12');
                cartasGanadoras = [0,4,8,12];
            }
            if( this.validaCartaTablero( idTablero, cartas[1] )  && this.validaCartaTablero( idTablero, cartas[5] )  && this.validaCartaTablero( idTablero, cartas[9] )  && this.validaCartaTablero( idTablero, cartas[13] )  ){
                respuesta = true;
                console.log('A - Verticales - 1,5,9,13');
                cartasGanadoras = [1,5,9,13];
            }
            if( this.validaCartaTablero( idTablero, cartas[2] )  && this.validaCartaTablero( idTablero, cartas[6] )  && this.validaCartaTablero( idTablero, cartas[10] )  && this.validaCartaTablero( idTablero, cartas[14] )  ){
                respuesta = true;
                console.log('A - Verticales - 2,6,10,14');
                cartasGanadoras = [2,6,10,14];
            }
            if( this.validaCartaTablero( idTablero, cartas[3] )  && this.validaCartaTablero( idTablero, cartas[7] )  && this.validaCartaTablero( idTablero, cartas[11] )  && this.validaCartaTablero( idTablero, cartas[15] )  ){
                respuesta = true;
                console.log('A - Verticales - 3,7,11,15');
                cartasGanadoras = [3,7,11,15];
            }
            //Horizontales
            if( this.validaCartaTablero( idTablero, cartas[0] )  && this.validaCartaTablero( idTablero, cartas[1] )  && this.validaCartaTablero( idTablero, cartas[2] )  && this.validaCartaTablero( idTablero, cartas[3] )  ){
                respuesta = true;
                console.log('A - Horizontales - 0,1,2,3');
                cartasGanadoras = [0,1,2,3];
            }
            if( this.validaCartaTablero( idTablero, cartas[4] )  && this.validaCartaTablero( idTablero, cartas[5] )  && this.validaCartaTablero( idTablero, cartas[6] )  && this.validaCartaTablero( idTablero, cartas[7] )  ){
                respuesta = true;
                console.log('A - Horizontales - 4,5,6,7');
                cartasGanadoras = [4,5,6,7];
            }
            if( this.validaCartaTablero( idTablero, cartas[8] )  && this.validaCartaTablero( idTablero, cartas[9] )  && this.validaCartaTablero( idTablero, cartas[10] )  && this.validaCartaTablero( idTablero, cartas[11] )  ){
                respuesta = true;
                console.log('A - Horizontales - 8,9,10,11');
                cartasGanadoras = [8,9,10,11];
            }
            if( this.validaCartaTablero( idTablero, cartas[12] )  && this.validaCartaTablero( idTablero, cartas[13] )  && this.validaCartaTablero( idTablero, cartas[14] )  && this.validaCartaTablero( idTablero, cartas[15] )  ){
                respuesta = true;
                console.log('A - Horizontales - 12,13,14,15');
                cartasGanadoras = [12,13,14,15];
            }
            //4 esquinas 
            if( this.validaCartaTablero( idTablero, cartas[0] )  && this.validaCartaTablero( idTablero, cartas[3] )  && this.validaCartaTablero( idTablero, cartas[12] )  && this.validaCartaTablero( idTablero, cartas[15] )  ){
                respuesta = true;
                console.log('A - 4 esquinas - 0,3,12,15');
                cartasGanadoras = [0,3,12,15];
            }
            //Diagonales
            if( this.validaCartaTablero( idTablero, cartas[0] )  && this.validaCartaTablero( idTablero, cartas[5] )  && this.validaCartaTablero( idTablero, cartas[10] )  && this.validaCartaTablero( idTablero, cartas[15] )  ){
                respuesta = true;
                console.log('A - Diagonales - 0,5,10,15');
                cartasGanadoras = [0,5,10,15];
            }
            if( this.validaCartaTablero( idTablero, cartas[3] )  && this.validaCartaTablero( idTablero, cartas[6] )  && this.validaCartaTablero( idTablero, cartas[9] )  && this.validaCartaTablero( idTablero, cartas[12] )  ){
                respuesta = true;
                console.log('A - Diagonales - 3,6,9,12');
                cartasGanadoras = [3,6,9,12];
            }
            //Cuadros 4 figuras
            if( this.validaCartaTablero( idTablero, cartas[0] )  && this.validaCartaTablero( idTablero, cartas[1] )  && this.validaCartaTablero( idTablero, cartas[4] )  && this.validaCartaTablero( idTablero, cartas[5] )  ){
                respuesta = true;
                console.log('A - 4 figuras - 0,1,4,5');
                cartasGanadoras = [0,1,4,5];
            }
            if( this.validaCartaTablero( idTablero, cartas[2] )  && this.validaCartaTablero( idTablero, cartas[3] )  && this.validaCartaTablero( idTablero, cartas[6] )  && this.validaCartaTablero( idTablero, cartas[7] )  ){
                respuesta = true;
                console.log('A - 4 figuras - 2,3,6,7');
                cartasGanadoras = [2,3,6,7];
            }
            if( this.validaCartaTablero( idTablero, cartas[8] )  && this.validaCartaTablero( idTablero, cartas[9] )  && this.validaCartaTablero( idTablero, cartas[12] )  && this.validaCartaTablero( idTablero, cartas[13] )  ){
                respuesta = true;
                console.log('A - 4 figuras - 8,9,12,13');
                cartasGanadoras = [8,9,12,13];
            }
            if( this.validaCartaTablero( idTablero, cartas[10] )  && this.validaCartaTablero( idTablero, cartas[11] )  && this.validaCartaTablero( idTablero, cartas[14] )  && this.validaCartaTablero( idTablero, cartas[15] )  ){
                respuesta = true;
                console.log('A - 4 figuras - 10,11,14,15');
                cartasGanadoras = [10,11,14,15];
            }
            if( this.validaCartaTablero( idTablero, cartas[5] )  && this.validaCartaTablero( idTablero, cartas[6] )  && this.validaCartaTablero( idTablero, cartas[9] )  && this.validaCartaTablero( idTablero, cartas[10] )  ){
                respuesta = true;
                console.log('A - 4 figuras - 5,6,9,10');
                cartasGanadoras = [5,6,9,10];
            }
            if( this.validaCartaTablero( idTablero, cartas[1] )  && this.validaCartaTablero( idTablero, cartas[2] )  && this.validaCartaTablero( idTablero, cartas[5] )  && this.validaCartaTablero( idTablero, cartas[6] )  ){
                respuesta = true;
                console.log('A - 4 figuras - 1,2,5,6');
                cartasGanadoras = [1,2,5,6];
            }
            if( this.validaCartaTablero( idTablero, cartas[4] )  && this.validaCartaTablero( idTablero, cartas[5] )  && this.validaCartaTablero( idTablero, cartas[8] )  && this.validaCartaTablero( idTablero, cartas[9] )  ){
                respuesta = true;
                console.log('A - 4 figuras - 4,5,8,9');
                cartasGanadoras = [4,5,8,9];
            }
            if( this.validaCartaTablero( idTablero, cartas[6] )  && this.validaCartaTablero( idTablero, cartas[7] )  && this.validaCartaTablero( idTablero, cartas[10] )  && this.validaCartaTablero( idTablero, cartas[11] )  ){
                respuesta = true;
                console.log('A - 4 figuras - 6,7,10,11');
                cartasGanadoras = [6,7,10,11];
            }
            if( this.validaCartaTablero( idTablero, cartas[9] )  && this.validaCartaTablero( idTablero, cartas[10] )  && this.validaCartaTablero( idTablero, cartas[13] )  && this.validaCartaTablero( idTablero, cartas[14] )  ){
                respuesta = true;
                console.log('A - 4 figuras - 9,10,13,14');
                cartasGanadoras = [9,10,13,14];
            }

                break;
            case 'B': // POZO
            console.log('Validar victoria - Pozo');
            if( this.validaCartaTablero( idTablero, cartas[5] )  && this.validaCartaTablero( idTablero, cartas[6] )  && this.validaCartaTablero( idTablero, cartas[9] )  && this.validaCartaTablero( idTablero, cartas[10] )  ){
                respuesta = true;
                console.log('B - POZO - 5,6,9,10');
            }
                break;
            case 'C': // 4 ESQUINAS
            console.log('Validar victoria - 4 esquinas');
            if( this.validaCartaTablero( idTablero, cartas[0] )  && this.validaCartaTablero( idTablero, cartas[3] )  && this.validaCartaTablero( idTablero, cartas[12] )  && this.validaCartaTablero( idTablero, cartas[15] )  ){
                respuesta = true;
                console.log('C - 4 ESQUINAS - 0,3,12,15');
            }
                break;
            case 'D': // TABLA LLENA
            console.log('Validar victoria - tabla llena');
            if( this.validaCartaTablero( idTablero, cartas[0] )  && this.validaCartaTablero( idTablero, cartas[1] )  && this.validaCartaTablero( idTablero, cartas[2] )  && this.validaCartaTablero( idTablero, cartas[3] )  && this.validaCartaTablero( idTablero, cartas[4] )  && this.validaCartaTablero( idTablero, cartas[5] )  && this.validaCartaTablero( idTablero, cartas[6] )  && this.validaCartaTablero( idTablero, cartas[7] )  && this.validaCartaTablero( idTablero, cartas[8] )  && this.validaCartaTablero( idTablero, cartas[9] )  && this.validaCartaTablero( idTablero, cartas[10] )  && this.validaCartaTablero( idTablero, cartas[11] )  && this.validaCartaTablero( idTablero, cartas[12] )  && this.validaCartaTablero( idTablero, cartas[13] )  && this.validaCartaTablero( idTablero, cartas[14] )  && this.validaCartaTablero( idTablero, cartas[15] )   ){
                respuesta = true;
                console.log('D - TABLA LLENA - 0,1,2,....,15');
            }
                break;
            case 'E': // 7 LOCO
            console.log('Validar victoria - 7 loco');
            let sumadas = 0;
            if( this.validaCartaTablero( idTablero, cartas[0] )  ){
                sumadas++;
            }
            if( this.validaCartaTablero( idTablero, cartas[1] )  ){
                sumadas++;
            }
            if( this.validaCartaTablero( idTablero, cartas[2] )  ){
                sumadas++;
            }
            if( this.validaCartaTablero( idTablero, cartas[3] )  ){
                sumadas++;
            }
            if( this.validaCartaTablero( idTablero, cartas[4] )  ){
                sumadas++;
            }
            if( this.validaCartaTablero( idTablero, cartas[5] )  ){
                sumadas++;
            }
            if( this.validaCartaTablero( idTablero, cartas[6] )  ){
                sumadas++;
            }
            if( this.validaCartaTablero( idTablero, cartas[7] )  ){
                sumadas++;
            }
            if( this.validaCartaTablero( idTablero, cartas[8] )  ){
                sumadas++;
            }
            if( this.validaCartaTablero( idTablero, cartas[9] )  ){
                sumadas++;
            }
            if( this.validaCartaTablero( idTablero, cartas[10] )  ){
                sumadas++;
            }
            if( this.validaCartaTablero( idTablero, cartas[11] )  ){
                sumadas++;
            }
            if( this.validaCartaTablero( idTablero, cartas[12] )  ){
                sumadas++;
            }
            if( this.validaCartaTablero( idTablero, cartas[13] )  ){
                sumadas++;
            }
            if( this.validaCartaTablero( idTablero, cartas[14] )  ){
                sumadas++;
            }
            if( this.validaCartaTablero( idTablero, cartas[15] )  ){
                sumadas++;
            }
            if(sumadas >= 7){
                respuesta = true;
                console.log('E - 7 LOCO');
            }
                break;
            case 'F': // CRUZADA
            console.log('Validar victoria - cruzada');
            if( this.validaCartaTablero( idTablero, cartas[0] )  && this.validaCartaTablero( idTablero, cartas[5] )  && this.validaCartaTablero( idTablero, cartas[10] )  && this.validaCartaTablero( idTablero, cartas[15] )   &&  this.validaCartaTablero( idTablero, cartas[3] )  && this.validaCartaTablero( idTablero, cartas[6] )  && this.validaCartaTablero( idTablero, cartas[9] )  && this.validaCartaTablero( idTablero, cartas[12] )  ){
                respuesta = true;
                console.log('F - CRUZADA - 0,5,10,15,3,6,9,12');
            }
                break; 
            case 'G': // DOS LOCO
            let sumadas2 = 0;
            if( this.validaCartaTablero( idTablero, cartas[0] )  ){
                sumadas2++;
            }
            if( this.validaCartaTablero( idTablero, cartas[1] )  ){
                sumadas2++;
            }
            if( this.validaCartaTablero( idTablero, cartas[2] )  ){
                sumadas2++;
            }
            if( this.validaCartaTablero( idTablero, cartas[3] )  ){
                sumadas2++;
            }
            if( this.validaCartaTablero( idTablero, cartas[4] )  ){
                sumadas2++;
            }
            if( this.validaCartaTablero( idTablero, cartas[5] )  ){
                sumadas2++;
            }
            if( this.validaCartaTablero( idTablero, cartas[6] )  ){
                sumadas2++;
            }
            if( this.validaCartaTablero( idTablero, cartas[7] )  ){
                sumadas2++;
            }
            if( this.validaCartaTablero( idTablero, cartas[8] )  ){
                sumadas2++;
            }
            if( this.validaCartaTablero( idTablero, cartas[9] )  ){
                sumadas2++;
            }
            if( this.validaCartaTablero( idTablero, cartas[10] )  ){
                sumadas2++;
            }
            if( this.validaCartaTablero( idTablero, cartas[11] )  ){
                sumadas2++;
            }
            if( this.validaCartaTablero( idTablero, cartas[12] )  ){
                sumadas2++;
            }
            if( this.validaCartaTablero( idTablero, cartas[13] )  ){
                sumadas2++;
            }
            if( this.validaCartaTablero( idTablero, cartas[14] )  ){
                sumadas2++;
            }
            if( this.validaCartaTablero( idTablero, cartas[15] )  ){
                sumadas2++;
            }
            if(sumadas2 >= 2){
                respuesta = true;
                console.log('G - 2 LOCO');
            }
            break;

        }
 
    if(respuesta){
      this.validarGanador( idTablero );
    }
    return respuesta ;
} 
  ponerFrijolCarta(idTablero:string, idCarta:string ){
    console.log('ponerFrijolCarta');
    let tablero = this.tablerosService.getTablero( idTablero );

    if( this.cartas_cantadas.slice(0, 3).indexOf( idCarta ) > -1 ){
      this.tablero_carta.unshift({ idTablero:idTablero, idCarta:idCarta });
      this.validarTablero( tablero );
    }
  } 
  async usarTableroJuego( idTablero ){
    console.log("JuegoService | usarTableroJuego " );  
    if(!this.maximoTableros()){ 
      let respuesta = { respuesta: false, tableros: [] };
      respuesta = await this.usarTableroJuegoPromesa( idTablero ); 
      return respuesta;
    }else{ 
      return false;
    }
     
  }
  
  async usarTableroJuegoPromesa( idTablero ){  
    console.log("JuegoService | usarTableroJuegoPromesa " );  
    let respuesta = false;
    let tableros = [];
    let mensaje = "";
    //Como la respuesta la obtenemos del socket y necesitamos devolverla.
    //Un async no es suficiente. Necesitamos una promesa.
    await new Promise(( resolver, rechazar ) => { 
      this.socket.emit('usar-tablero', { 
          idTablero: idTablero, 
          idSala: this.idSala, 
          idJugador:  this.jugadorService.getIdJugador()
        }, ( datosServer ) => {  
        resolver({
          estatus: datosServer.estatus,
          tableros: datosServer.tableros,
          mensaje: datosServer.msg
        });
      }); 
    }).then(( msg: any )=>{ 
      console.log("Agregar tablero", msg);
      respuesta = msg.estatus;
      tableros = msg.tableros;
      mensaje =  msg.mensaje;
    }).catch( ( msg: any ) => { 
      respuesta = false;
    });  
    return { respuesta, tableros, mensaje };
  }
  async quitarTableroJuego( idTablero ){
    console.log("JuegoService | quitarTableroJuego " );  
    let respuesta = { respuesta: false, tableros: [] };
    respuesta = await this.quitarTableroJuegoPromesa( idTablero ); 
    return respuesta;
  }
  async quitarTableroJuegoPromesa( idTablero ){  
    console.log("JuegoService | quitarTableroJuegoPromesa " );  
    let respuesta = false;
    let tableros = [];
    //Como la respuesta la obtenemos del socket y necesitamos devolverla.
    //Un async no es suficiente. Necesitamos una promesa.
    await new Promise(( resolver, rechazar ) => { 
      this.socket.emit('retirar-tablero', { 
        idTablero: idTablero, 
        idSala: this.idSala, 
        idJugador:  this.jugadorService.getIdJugador()
      }, ( datosServer ) => {  
        return resolver({
          estatus: datosServer.estatus,
          tableros: datosServer.tableros,
          mensaje: datosServer.msg
        });
      }); 
    }).then(( msg: any )=>{ 
      console.log("Quitar tablero", msg);
      respuesta = msg.estatus;
      tableros = msg.tableros;
    }).catch( ( msg: any ) => { 
      respuesta = false;
    });  
    return { respuesta, tableros };
  }
  async validarSiTenemosTableroDisponible(){
    console.log('validarSiTenemosTableroDisponible');
    //Si no tiene tablero activo y tiene al menos un tablero existente. Usa uno existente.
    if(this.tablerosService.getTablerosActivos().length == 0 ){
      if(this.tablerosService.getTodosTableros().length == 0){ 
        await this.tablerosService.crearTableroAzar();
      }
      let tableroAzar = Math.floor(Math.random() * (this.tablerosService.getTodosTableros().length));
      let tableros = await this.tablerosService.getTodosTableros();
      let tableroSeleccionado = await tableros[tableroAzar];
      
      let respuesta = await this.usarTableroJuego( tableros[tableroAzar].idTablero ); 
      if(respuesta){ 
        this.tablerosService.setTablerosActivos( respuesta.tableros ); 
        if(this.maximoTableros()){
          this.mensajeAlerta('Máximo de tableros alcanzado');
        }
      }else{
        this.mensajeAlerta('No se pudo agregar el tablero');
      } 

    }
  }
  mezclar(arr) {
    console.log('mezclar');
    let i,  j, temp, h;

    for(h = 0; h < 5; h++)
    for (i = arr.length - 1; i > 0; i--) {
        j = Math.floor(Math.random() * (i + 1));
        temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }
    return arr;    
  };
  resetTablerosActivos(){
    this.tablerosService.resetTablerosActivos();
  }
  /*---------------FIN FUNCIONES TABLERO--------------------*/
  /*-------------INICIO FUNCIONES SONIDOS-------------------*/
  reproducirSonido(idCarta){
    console.log('reproducirSonido');
    try{ 
      if(this._sonidoActivo){
        let carta = this._cartasJuego.find( carta => carta.idCarta == idCarta); 
        let urlSonido = 'assets/audios/'+ this.jugadorService.audio + '/' + carta.audio;
        if(this._plataformaNativa){

          let extraUrl = '';
          if(this.platform.is('android')){
            console.log("Android");
            //extraUrl = "../public/"; 
          }else{
            console.log("IOS");
            //extraUrl = "/"; 
          }
          //Validamos que exista el audio
          let nombreIdAudio = 'mp3_'+carta.audio; 
          this.IDAudioReproduciendo = nombreIdAudio; 
          try{ 
            console.log("URL Sonido: " + extraUrl + urlSonido);
            this.nativeAudio.preloadSimple(nombreIdAudio, extraUrl + urlSonido).then(( data ) => {
              //this.estatusSonido = "Audio loaded ok"; 
              console.log("Paso audio: Cargado");
              this.nativeAudio.play(nombreIdAudio, (a) => { 
                console.log("Paso play: Played");
                console.log("Funcion: ", a);
                this.nativeAudio.unload(nombreIdAudio); 
              } ).then(r => console.log("OK play",r) ).catch(r => console.log("Error play ",r) );
            }, ( err ) => {
              console.log("Excepciòn al reproducir el audio");
              this.estatusSonido = err;
            });

            
            //this.estatusSonido = 'Playing ' + nombreIdAudio;
          }catch(e){
            this.estatusSonido = 'Excep Audio - plugin: ' + e ;
          } 

        }else{
          this.audioPlayer.src = urlSonido;
          this.audioPlayer.play();

        }
        
      } 
    }catch(e){
        this.estatusSonido = 'Excep Audio audio'+e;
    }
  }
  detenerSonido(){
    if(this._plataformaNativa){
      this.nativeAudio.stop(this.IDAudioReproduciendo);
    }else{
      this.audioPlayer.pause();
    } 
  }
  cambiarSonido(){ 
    console.log("JuegoService | cambiarSonido ");
    this._sonidoActivo = !this._sonidoActivo;
    if(!this._sonidoActivo){
      this.detenerSonido();
    }
  }
  /*---------------FIN FUNCIONES SONIDO--------------------*/
  /*-------------INICIO FUNCIONES CONTROL-------------------*/

  finJuegoFuncion(){
    //Se acabo el juego
    console.log("Terminar juego");
    this.terminarJuego();
    this.marcarFinJuegoJugador();
    this.reiniciarJuegoTurno();
  }
  reiniciarTiemposCarta(){
    console.log('reiniciarTiemposCarta');
    this.tiempoInicial  = this.getTiempoJuego() * 10;
    this.tiempoRestante = this.getTiempoJuego() * 10;
  }
  reiniciarTiemposInicio(){
    console.log('reiniciarTiemposInicio');
    this.tiempoInicial  = 3 * 10;
    this.tiempoRestante = 3 * 10;
  } 
  reiniciarJuegoTurno(){
    console.log('reiniciarJuego');
    this.reiniciarValoresJuegoInicio();
  }
  reiniciarJuegoMaestro(){
    this.setPartidaActual(0); 
    this.reiniciarValoresJuegoInicio(); 
    this.marcarSalaEspera();
    this.reiniciarCartasCantadas();
    this.reiniciarFichasTablero();
    if(this.esHost()){
      this.emitirReiniciar();
    }
  }
  reiniciarCartasCantadas(){
    console.log('reiniciarCartasCantadas');
    this.cartas_cantadas = []; //"1", "2", "3", "4"
  }
  reiniciarFichasTablero(){
    this.tablero_carta = [];
  }
  reiniciarValoresJuegoInicio(){
    this.reiniciarCartasCantadas();
    this.reiniciarTiemposInicio();
    this.permitirIniciar();
    this.reiniciarTiemposInicio();
  }
  terminarJuego(){
    console.log('terminarJuego'); 
    this.finJuego = true;
  }
  permitirIniciar(){
    console.log('permitirIniciar');
    this.finJuego = false;
  }
  /*---------------FIN FUNCIONES CONTROL--------------------*/
  /*-------------INICIO FUNCIONES TIEMPO--------------------*/
  contadorCarta(){ 
    console.log('JuegoService | contadorCarta');
    if( this.valorTiempoJuego.valor > 0){ 
      this.interval = setInterval(() => {
        if(this.tiempoRestante > 0) {
          this.tiempoRestante-- ;
        } else { 
          if( this.finJuego ){
            //this.finJuegoFuncion();
          }
        }
        //console.log('Porcentaje: ' + this.tiempoRestante*100 / this.tiempoInicial);
      },100)
    }
  }  
  contadorCartaAdmin(){
    console.log('JuegoService | contadorCartaAdmin');
    if( this.valorTiempoJuego.valor > 0){ 
      this.interval = setInterval(() => { 
        if(this.tiempoRestante > 0) {
          this.tiempoRestante-- ;
        } else {
          this.cartaManual();
        }
        //console.log('Porcentaje: ' + this.tiempoRestante*100 / this.tiempoInicial);
      },100)
    }
  }
  cartaManual(){
    if(this.finJuego){
      console.log("Terminar juego");
      this.marcarFinJuego();
      this.reiniciarJuegoTurno();
    }else{
      this.sacarCartaAleatoria();
      this.reiniciarTiemposCarta();
    }
  }
  terminarTiempo(){
    console.log('terminarTiempo');
    this.tiempoRestante -= this.tiempoInicial * 10;
  }
  /*---------------FIN FUNCIONES TIEMPO---------------------*/
  /*------------INICIO FUNCIONES TABLERO--------------------*/
  bloquearPosicionCarta(posicion: number){
    return this.posicionCarta(posicion, this.tipoJuego);
  }
  posicionCarta(posicion: number, tipoJuego: string){
    // 0  1  2  3
    // 4  5  6  7
    // 8  9 10 11
    //12 13 14 15
    if(tipoJuego == 'A'){
      return false;
    }
    if(tipoJuego == 'B'){ //Pozo
      if(posicion == 0 || posicion == 1 || posicion == 2 || posicion == 3 ){
        return true
      }
      if(posicion == 4  || posicion == 7 ){
        return true
      }
      if(posicion == 8  || posicion == 11 ){
        return true
      }
      if(posicion == 12 || posicion == 13 || posicion == 14 || posicion == 15 ){
        return true
      }
      return false;
    } 
    if(tipoJuego == 'C'){ //4 esquinas
      if( posicion == 1 || posicion == 2  ){
        return true
      }
      if(posicion == 4 || posicion == 5 || posicion == 6 || posicion == 7 ){
        return true
      }
      if(posicion == 8 || posicion == 9 || posicion == 10 || posicion == 11 ){
        return true
      }
      if( posicion == 13 || posicion == 14  ){
        return true
      }
      return false;
    }
    if(tipoJuego == 'D'){ //Tabla llena
      return false;
    }
    if(this.tipoJuego == 'E'){ //7 Loco
      return false;
    }
    if(tipoJuego == 'F'){// Cruzada
      if( posicion == 1 || posicion == 2  ){
        return true
      }
      if(posicion == 4  || posicion == 7 ){
        return true
      }
      if(posicion == 8  || posicion == 11 ){
        return true
      }
      if( posicion == 13 || posicion == 14  ){
        return true
      }
      return false;
    }
    if(tipoJuego == 'G'){//2 Loco
      return false;
    }  
  }
  /*--------------FIN FUNCIONES TABLERO---------------------*/
  /*------------INICIO FUNCIONES ALERTAS--------------------*/
  async mensajeAlerta( mensaje: string) { 
    const toast = await this.toastController.create({ 
      message: mensaje,
      duration: 2000,
      position: 'bottom',
      cssClass:"toast-class" 
    });
    toast.present();
  }
  async mostrarDialogoJuego(){
    console.log("mostrarDialogoJuego");
    if(!this.mostrandoDialogo){ 
      this.mostrandoDialogo = true;
      if( this.numeroJuegoActual >= this.nombreNumeroJuegos ){
        await this.mostrarListaGanadores2();
      }else{
        if(this.eresGanador()){
          await this.mostrarGanaste2();
        }else{
          await this.mostrarPerdiste2();
        }
      } 
    }
  }
  async mostrarGanaste2() {
    console.log('Mostrando ganste');
    if( this.numeroJuegoActual < this.nombreNumeroJuegos ){
      const modal = await this.modalController.create({
        component: MostrarGanadorComponent,
        cssClass: 'my-custom-class'
      });
      modal.onWillDismiss().then((respuesta: any) => {
        this.mostrandoDialogo = false;
        console.log();
      });
      return await modal.present();
    }
  }
  async mostrarPerdiste2() {
    console.log('Mostrando perdiste');
    if( this.numeroJuegoActual < this.nombreNumeroJuegos ){
      const modal = await this.modalController.create({
        component: MostrarPerdedorComponent,
        cssClass: 'my-custom-class',
        componentProps: { 
          ganadores: this.ganadores,
          tirada: this.numeroJuegoActual
        }
      });
      modal.onWillDismiss().then((respuesta: any) => {
        this.mostrandoDialogo = false;
      });
      return await modal.present();
    }
  }
  async mostrarListaGanadores2() {
    console.log('Mostrando lista ganadores');
    const modal = await this.modalController.create({
      component: MostrarGanadoresComponent,
      cssClass: 'my-custom-class',
      componentProps: { 
        ganadores: this.ganadores
      }
    });
    modal.onWillDismiss().then((respuesta: any) => {
      this.mostrandoDialogo = false;
      if (respuesta !== null) {
        console.log(respuesta); 
        if( respuesta.data.peticion == 'salir' ){

          console.log("Terminamos juego"); 
          this.abandonarPartida();

        } else {
          console.log("Se reinicia juego");
          this.reiniciarJuegoMaestro(); 
          
        }
      }
    });
    return await modal.present();
  }

  /*-------------FIN FUNCIONES ALERTAS----------------------*/


  /*------------INICIO FUNCIONES SOCKETS--------------------*/

    emit( evento: string, payload?: any, callback?: Function ) {

      console.log('Emitiendo', evento);
      // emit('EVENTO', payload, callback?)
      this.socket.emit( evento, payload, callback );
  
    }
  
    listen( evento: string ) {
      return this.socket.fromEvent( evento );
    } 
    checkPlatform(){
      if(this.platform.is('cordova')){ 
        this._plataformaNativa = true;
      }else{ 
        this._plataformaNativa = false;
      }
    }
    checkStatus(){ 
      this.socket.on('connect', () => {
        this.socketStatus = true;
        this.idSocket = this.socket.ioSocket.id; 
        console.log("Conectado al servidor - idSocket: " + this.idSocket); 
      });
      this.socket.on('disconnect', () => {
        this.socketStatus = false;
        this.idSocket = 'YO';
        this.mensajeAlerta("Perdíste conexión");
        this.setJuegoInactivo();
        this.router.navigate(['/home']);
        console.log("Desconectado del servidor ");
      });
      
      this.socket.on('ingreso-jugador', ( info: any ) => {
        let nombre = info.nombre;
        console.log("ingreso-jugador ", info);
        this.mensajeAlerta('Ingresó ' + nombre + ' a la partida'); 
      });
      this.socket.on('actualizar-jugadores', ( info: any ) => {
        this.setJugadoresSala( info.jugadores );
        console.log("actualizar-jugadores ", info);
      });
      this.socket.on('actualizar-jugadores', ( info: any ) => {
        this.setJugadoresSala( info.jugadores );
        console.log("actualizar-jugadores ", info);
      });
      this.socket.on('actualizar-total-tiradas', ( info: any ) => { 
        this.setTotalJuegos(info.totalTiradas);
        console.log("actualizar-total-tiradas ", info);
      });
      this.socket.on('actualizar-tiempo-juego', ( info: any ) => {
        this._tiempoJuego = info.tiempoJuego;
        console.log("actualizar-tiempo-juego ", info);
      });
      this.socket.on('actualizar-tipo-juego', ( info: any ) => {
        this.tipoJuego = info.tipoJuego;
        console.log("actualizar-tipo-juego ", info);
      });
      this.socket.on('actualizar-ganancia-juego', ( info: any ) => {
        this.gananciaVip = info.ganancia;
        console.log("actualizar-ganancia-juego ", info);
      });
      this.socket.on('set-no-partida', ( info: any ) => { 
         
      console.log("set-no-partida ", info);
      console.log("Se actualiza num. partida ", info.noPartida);
      console.log("Se actualiza tipo partida ", info.tipoJuego); 
      console.log("Se actualiza Tiempo Juego ", info.tiempoJuego); 
      console.log("Se actualiza Ganancia VIP ", info.gananciaVip);
      console.log("Se actualiza totalJuegos ", info.totalJuegos);
      
 
      this.tipoSala = 'B'; //Privada 
      this.setTipoVictoria(info.tipoJuego);
      this.setTiempoJuego(info.tiempoJuego);
      this.setGananciaVIP(info.gananciaVip); 
      this.setPartidaActual( info.noPartida );  
      this.setTotalJuegos(info.totalJuegos);

      });
      this.socket.on('actualizar-tipo-sala', ( info: any ) => {
        this.tipoSala = info.tipoSala;
        console.log("actualizar-tipo-sala ", info);
      });
      this.socket.on('iniciar-juego', async ( info: any ) => { 
          console.log("iniciar-juego ", info);
          await this.validarSiTenemosTableroDisponible();
          clearInterval( this.interval ); 
          this.resetSoyGanador();
          this.reiniciarJuegoTurno(); 
          this.setPartidaActual(info.noPartida);  
          this.setJuegoActivo(); 
          this.reiniciarFichasTablero();
          this.reiniciarCartasCantadas(); 
      });
      this.socket.on('sacar-carta', ( info: any ) => { 
        console.log("sacar-carta ", info);
        this.reiniciarTiemposCarta();
        this.sacarCarta( info.idCarta );
      });
      this.socket.on('mandar-ganador', ( info: any ) => {  
        console.log("esuchamos mandar-ganador ", info); 
        this.terminarJuego();
      });
      this.socket.on('enviar-ganadores', ( info: any ) => {  
        console.log("esuchamos enviar-ganadores ", info); 
        this.setGanadores(info.ganadores);
        this.mostrarDialogoJuego();
      });
      this.socket.on('terminar-juego', ( info: any ) => { 
        console.log("esuchamos terminar-juego ", info);
        console.log("terminar-juego - token" , info.token );
        this.guardarToken(info.token); 
        this.terminarJuego(); 
        this.marcarFinJuego();
      }); 
      this.socket.on('terminar-partida', ( info: any ) => {
        console.log("esuchamos terminar-partida ", info); 
        this.terminarJuego(); 
        this.setGanadores(info.ganadores);
      });
      this.socket.on('reiniciar-datos', ( info: any ) => {  
        console.log("esuchamos reiniciar-datos ", info); 
      });
      this.socket.on('actualizar-tiradas', ( info: any ) => {  
        console.log("esuchamos actualizar-tiradas ", info); 
      });
      this.socket.on('fin-invitado', async ( info: any ) => {  
        console.log("esuchamos fin-invitado ", info);  
        this.terminarJuego();
        this.setGanadores(info.ganadores);
        for(let i = 0; i < info.ganadores.length ; i++){
          if(info.ganadores[i].tirada == this.numeroJuegoActual && info.ganadores[i].idJugador == this.jugadorService.getIdJugador() ){
            this.setSoyGanador();
          }
        }
        this.mostrarDialogoJuego();
        this.reiniciarCartasCantadas();  
        this.reiniciarFichasTablero();
        this.setJuegoInactivo();

        //-1 significa manual
        if( this.valorTiempoJuego.valor < 0){ 
          this.finJuegoFuncion();
        }
      });
      this.socket.on('mensaje-vip', ( info: any ) => {  
        console.log("esuchamos mensaje-vip ", info); 
        this.mensajeAlerta( info.mensaje );
      });
      
      this.socket.on('salir-partida-jugador', ( info: any ) => {  
        console.log("esuchamos salir-partida-jugador ", info);   
        this.abandonarPartida();
      });
  
      
      this.socket.on('actualizar-token', ( info: any ) => {  
        console.log("esuchamos actualizar-token token ");  
        this.guardarToken( info.token );
      });
  
      this.socket.on('nuevo-host', ( info: any ) => {  
        console.log("esuchamos nuevo-host ", info);   
        this.setHost(info.idHost);
        if(this.idHost == this.idSocket){ 
          this.router.navigate(['/new-free-room']);
        } 
        this.terminarJuego();
        this.marcarFinJuego();
      });
      
    }
    
  /*-------------FIN FUNCIONES SOCKETS----------------------*/
}
