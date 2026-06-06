import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { JuegoService } from '../../../services/juego.service';
import { AlertController } from '@ionic/angular';
import { TablerosService } from '../../../services/tableros.service';

@Component({
  selector: 'app-listar-opciones',
  templateUrl: './listar-opciones.component.html',
  styleUrls: ['./listar-opciones.component.scss'],
})
export class ListarOpcionesComponent implements OnInit {

  public tipoVentana:string = "botones";
  public idSala = "";

  constructor(
    private router: Router,
    private juegoService: JuegoService,
    public alertController: AlertController,
    public tablerosService: TablerosService,
  ) { }


  ngOnInit() {}

  mostrarVentana(tipo:string){
    this.tipoVentana = tipo;
  }

  crear_sala(){
    console.log("Crear sala");
    this.router.navigate(['/create-room']);
  }
  
  mostrar_buscar_sala(){
    console.log("Wait room");
    this.mostrarVentana('buscar');
    //this.router.navigate(['/search-room']);
  } 
  async buscar_sala(){
    console.log("Wait room"); 
    console.log(" this.idSala ",this.idSala);
    let sala = await this.juegoService.cargarSala( this.idSala );
    if(sala){ 
      this.router.navigate(['/wait-room']);
    }else{
      this.presentarAlertaError();
    } 
  }
  regresar(){
    this.mostrarVentana('botones');
  }
  async presentarAlertaError() {
    const alert = await this.alertController.create({
      cssClass: 'my-custom-class',
      header: 'Alerta', 
      message: 'Código de sala incorrecto. Deben ser 6 caracteres.',
      buttons: ['Aceptar']
    });

    await alert.present();
  }
}
