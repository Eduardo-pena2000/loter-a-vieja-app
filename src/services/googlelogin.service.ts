import { Injectable } from '@angular/core';
import '@codetrix-studio/capacitor-google-auth';
import { Plugins } from '@capacitor/core';

import { GooglePlus } from '@ionic-native/google-plus/ngx';
import { JugadorService } from './jugador.service';
import { HttpClient } from '@angular/common/http';

import { ControlDeCarga, Toast } from '../shared/funciones';
import { environment } from '../environments/environment';
import { Router } from '@angular/router';
const base_url = environment.base_url;

@Injectable({
  providedIn: 'root'
})
export class GoogleloginService {

  userInfo = {};
  controlCarga: ControlDeCarga = new ControlDeCarga();
  toast: Toast = new Toast();
  
  constructor(
    private router: Router,
    private google: GooglePlus, 
    private http: HttpClient,
    private jugadorService: JugadorService
    ) { }

  
  async googleSignup() {  
    this.controlCarga.mostrarLoader("Cargando");
    try{ 
      console.log("Google sign up");
      this.google.login({}).then( (response) => {
        let datosRespuesta = response;
        this.userInfo = JSON.stringify(response);
        //alert(JSON.stringify(response)); 
        if(datosRespuesta != null){
          try{ 
            this.http.post(`${ base_url }/api/login/google-data`, {
              userID: datosRespuesta.accessToken,
              token: datosRespuesta,
              nombre: datosRespuesta.displayName,
              correo: datosRespuesta.email
            } ).subscribe((data: any) => { 
              console.log('GoogleLogin - loadUserData - ok :Google login | ', data); 
              this.jugadorService.guardarLocalStorage( data.token );
              
              this.controlCarga.ocultarLoader();
              this.router.navigate(['/home']);

            }, (err) => {
              this.controlCarga.ocultarLoader(); 
              this.toast.mensajeToast("Error con Google",'danger'); 
              console.log('GoogleLogin - loadUserData - err : error al login | ', JSON.stringify(err) );
            });  
          }catch(err){
            this.controlCarga.ocultarLoader();
          } 
        }else{ 
          this.controlCarga.ocultarLoader();
          this.toast.mensajeToast("Excepción con Google",'danger'); 
        }
      })
      .catch(err => {
        this.controlCarga.ocultarLoader();
        this.toast.mensajeToast("Excepción de login con google, Error: "+ err,'danger');  
      });
      /*const googleUser = await Plugins.GoogleAuth.signIn() as any;
      console.log('my user: ', googleUser);
      this.userInfo = googleUser;*/

    }catch(err){
      //this.userInfo = "Excep";
      console.log("Error al cargar el splash screen");
    }

    //console.log("Validando con Google")
  }

}
