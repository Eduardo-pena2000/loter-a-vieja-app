import { Component, OnInit } from '@angular/core';
import { MenuController } from '@ionic/angular'; 
import { Location } from "@angular/common";;
import { AlertController } from '@ionic/angular';
import { JuegoService } from '../../services/juego.service';
import { Router } from '@angular/router';
import { PopoverController } from '@ionic/angular';
import { ListarGananciasVipComponent } from '../components/listar-ganancias-vip/listar-ganancias-vip.component'; 
import { JugadorService } from '../../services/jugador.service';

@Component({
  selector: 'app-wait-room',
  templateUrl: './wait-room.page.html',
  styleUrls: ['./wait-room.page.scss'],
})
export class WaitRoomPage implements OnInit {

  tipo_sala_boton = '../../assets/images/SVG/button-red.svg';
  tipo_sala = '¡No estoy listo!';
  public mostrar = "tableros"; //"jugadores";
  public opcionActiva = 'tableros';

  constructor(
    public menuCtrl: MenuController,
    private location: Location,
    public juegoService:JuegoService,
    public alertController: AlertController,
    private router: Router,
    public popoverController: PopoverController,
    private jugadorService:JugadorService
  ) { 
    
    if(this.juegoService.idSala == 'ABCDE'){
      this.router.navigate(['/home']);
    }
    
  }

  ngOnInit() {
    if(this.juegoService.idSala.length >= 8){
      this.juegoService.getInfoSala();
    } 
    
  }
  ionViewWillEnter(){
    this.menuCtrl.enable(false); 
  }
  ionViewWillLeave(){ 
    this.menuCtrl.enable(true);
  }

  ionViewDidLeave(){
    //Si no lo volvieron host, se sale.
    if(!this.juegoService.esHost()){
      this.juegoService.desconectarPartida();
    } 
    console.log("Desconectar de la partida");
  }
  async presentarAlertaSalir() {
    const alert = await this.alertController.create({
      cssClass: 'my-custom-class',
      header: 'Confirmación', 
      message: '¿Estás seguro(a) que deseas abandonar la partida?',
      buttons: [{
        text: 'Cancelar',
        role: 'cancel',
        cssClass: 'secondary',
        handler: () => {
          
        }
      },{
        text: 'Salir', 
        cssClass: 'secondary',
        handler: () => {
          this.regresar();
        }
      }]
    });

    await alert.present();
  }
  regresar() {
    this.location.back();
  } 
  showMenu() {
    this.menuCtrl.open();
  }

  mostrarTableros(){

  }

  iniciarJuego(){ 
    
  }
  cambiarTipoSala(){
    if(this.tipo_sala_boton ==  '../../assets/images/SVG/button-green.svg'){
      this.tipo_sala_boton =  '../../assets/images/SVG/button-red.svg';
      this.tipo_sala = '¡No estoy listo!';
    }else{
      this.tipo_sala_boton =  '../../assets/images/SVG/button-green.svg';
      this.tipo_sala = '¡Ya estoy listo!';
    }
  }
  cambiarVentanaF(nombreVentana){
    this.mostrar = nombreVentana;

    console.log('cambiarVentanaF', this.mostrar);
  }
  activar(opcion){
    switch(opcion){
      case 'juego':
      this.mostrar = 'jugadores';
        break;
      case 'tableros':
        this.mostrar = 'tableros';
        break;
      case 'opciones':
        break;
    }
    this.opcionActiva = opcion;
  }

  async mostrarHistorialGanancias(ev){ 
      this.juegoService.getHistoriaGanancias()
      const popover = await this.popoverController.create({
        component: ListarGananciasVipComponent,
        cssClass: 'my-custom-class',
        event: ev,
        translucent: true,
        componentProps: { 
          ganadores: this.juegoService.ganadores,
          idJugador: this.jugadorService.getIdJugador()
        }
      });
      await popover.present();
  
      const { role } = await popover.onDidDismiss();
      console.log('onDidDismiss resolved with role', role); 
  }
}
