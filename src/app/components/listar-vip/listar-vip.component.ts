import { Component, OnInit } from '@angular/core';
import { PartidasService } from '../../../services/partidas.service';
import { ControlDeCarga } from '../../../shared/funciones'; 
import { JugadorService } from '../../../services/jugador.service';
import { JuegoService } from 'src/services/juego.service';
import { AlertController } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-listar-vip',
  templateUrl: './listar-vip.component.html',
  styleUrls: ['./listar-vip.component.scss'],
})
export class ListarVipComponent implements OnInit {
  controlDeCarga = new ControlDeCarga();

  public listaEventosVIP : any[]= [];
    
  constructor(
    private router: Router,
    public alertController: AlertController,
    private juegoService: JuegoService,
    private partidasService: PartidasService,
    private jugadorService: JugadorService
  ) { }

  ngOnInit() {
    this.cargarJuegosVIP();
  }

  ionViewWillEnter(){ 
    this.cargarJuegosVIP();
  }

  async cargarJuegosVIP(){
    await this.controlDeCarga.mostrarLoader('Cargando'); 
    this.partidasService.cargarJuegosVIP().subscribe( (msg :any) => {
      this.controlDeCarga.ocultarLoader();
      this.listaEventosVIP = msg.partidas; 
    }, err => {
      this.controlDeCarga.ocultarLoader();
    }); 
  }

  async ingresarPartida( idPartida ){
    console.log('ingresarPartidaVIP ', idPartida);
    let respuesta = await this.juegoService.cargarSalaVIP( idPartida );

    if(respuesta.estatus){  
      this.router.navigate(['/wait-room']);
    }else{
      if(respuesta.inscrito){
        this.router.navigate(['/event-boards']);
        console.log("Inscrito");
      }else{
        this.presentarAlertaError();
      }
      
    } 
  }

  enListaVIP(lista: any[]){
    let idJugador = this.jugadorService.getIdJugador();
 
    for(let i = 0; i < lista.length; i++){
      
      if(lista[i].idJugador == idJugador){ 
        return true;
      }
        
    }
    return false;
  }

  
  async buscar_sala(idSala: string){
    console.log("Wait room"); 
    console.log(" idSala ",idSala);
    let sala = await this.juegoService.cargarSalaVIP( idSala );
    if(sala){ 
      this.router.navigate(['/wait-room']);
    }else{
      this.presentarAlertaError();
    } 
  }
  async presentarAlertaError() {
    const alert = await this.alertController.create({
      cssClass: 'my-custom-class',
      header: 'Alerta', 
      message: 'La sala no está activa o no estás inscrito.',
      buttons: ['Aceptar']
    });

    await alert.present();
  }

}
