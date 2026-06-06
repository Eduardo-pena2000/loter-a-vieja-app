import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators, } from '@angular/forms';
import { MenuController } from '@ionic/angular'; 
import { Location } from "@angular/common";
import { LoadingController } from '@ionic/angular';
import { ToastController } from '@ionic/angular';
import { ControlDeCarga } from '../../shared/funciones'; 
import { JugadorService } from '../../services/jugador.service';

@Component({
  selector: 'app-my-profile',
  templateUrl: './my-profile.page.html',
  styleUrls: ['./my-profile.page.scss'],
})
export class MyProfilePage implements OnInit {
  controlDeCarga = new ControlDeCarga();
  public profileForm = this.fb.group({
    nombre:           ['' , [ Validators.required ] ],
    email:            ['',  [ Validators.required ] ],
    telefono:         ['',  [ Validators.required ] ],
  } ); 
  public passForm = this.fb.group({
    passwordold:     ['' , [ Validators.required ] ],
    password:        ['' , [ Validators.required ] ],
    password2:       ['',  [ Validators.required ] ],
  } ); 

  constructor(
    private location: Location, 
    private fb: FormBuilder,   
    public menuCtrl: MenuController,
    public loadingController: LoadingController,
    public jugadorService: JugadorService,
    public toastController: ToastController,
  ) { 
  }

  ngOnInit() {
    this.cargarInformacion();
  } 

  async cargarInformacion(){
    await this.controlDeCarga.mostrarLoader('Cargando'); 
    this.jugadorService.cargarInformacionJugador().subscribe( (resp: any) => { 
      this.controlDeCarga.ocultarLoader();
      
      if( resp.ok ){  
        this.profileForm.reset({
          nombre:       resp.jugador.nombre    ,
          email:        resp.jugador.email     ,
          telefono:     resp.jugador.telefono  , 
        });  
      }else{ 
        console.log('Error ',resp.msg); 
      }  
    }, ( estatusError:any ) => {
      this.controlDeCarga.ocultarLoader();
      console.log("Error cargarInformacion | jugadorService.inciarSesion ", estatusError.error);   
    }); 
  }

  regresar(){
    this.location.back();
  }

  showMenu(){
    this.menuCtrl.open();
  }

  guardarInformacion(){
    this.jugadorService.actualizarJugador(this.profileForm.value).subscribe( (resp: any) => { 
      if( resp.ok ){  
        this.mensajeOk(resp.msg);
      }else{
        this.mensajeError(resp.msg);
      }
    }, ( estatusError:any ) => {
      this.mensajeError('Excepción al actualizar');
      console.log( "Error MyProfilePage | jugadorService.guardarInformacion ", estatusError );   
    }); 
  }

  cambiarPassword(){

  }

  async mensajeError( mensaje: string) {
    console.log("Presentar mensaje ", mensaje);
    const toast = await this.toastController.create({ 
      message: mensaje,
      duration: 2000,
      position: 'bottom',
      color: 'danger'
    });
    toast.present();
  }
  async mensajeOk( mensaje: string) {
    console.log("Presentar mensaje ", mensaje);
    const toast = await this.toastController.create({ 
      message: mensaje,
      duration: 2000,
      position: 'bottom',
      color: 'success'
    });
    toast.present();
  }
}
