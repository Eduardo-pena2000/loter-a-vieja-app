import { Injectable } from '@angular/core';

import { Router } from '@angular/router';
import { FacebookLoginPlugin } from '@capacitor-community/facebook-login';
import { Plugins, registerWebPlugin } from '@capacitor/core';
import { isPlatform } from '@ionic/angular';
import { HttpClient } from '@angular/common/http';
import { FacebookLogin } from '@capacitor-community/facebook-login';
registerWebPlugin(FacebookLogin);
 
import { environment } from '../environments/environment';
import { JugadorService } from './jugador.service';
import { ControlDeCarga, Toast } from '../shared/funciones';
const base_url = environment.base_url;

@Injectable({
  providedIn: 'root'
})
export class FbloginService {

  controlCarga: ControlDeCarga = new ControlDeCarga();
  toast: Toast = new Toast();

  /* inicio fb */ 
  fbLogin: FacebookLoginPlugin;
  user = null;
  token = null;
  /* fin fb */

  constructor(
    private router: Router,
    private http: HttpClient,
    private jugadorService: JugadorService
  ) {
    this.setupFbLogin();
   }

    /* inicio fb login */
    async setupFbLogin() {
      if (isPlatform('desktop')) {
        this.fbLogin = FacebookLogin;
      } else {
        // Use the native implementation inside a real app!
        const { FacebookLogin } = Plugins;
        this.fbLogin = FacebookLogin;
      } 
    }
    async loginFB() {
      this.controlCarga.mostrarLoader("Cargando");
      try{
        const FACEBOOK_PERMISSIONS = ['email']; //, 'user_birthday'
        const result = await this.fbLogin.login({ permissions: FACEBOOK_PERMISSIONS });
     
        if (result.accessToken && result.accessToken.userId) { 
          this.token = result.accessToken; 
          this.loadUserData();
        } else if (result.accessToken && !result.accessToken.userId) { 
          // Web only gets the token but not the user ID
          // Directly call get token to retrieve it now
          this.getCurrentToken();
        } else {
          // Login failed
          this.controlCarga.ocultarLoader();
          this.toast.mensajeToast("Error al iniciar sesión con FB",'danger');
        }
      }catch(err){
        this.toast.mensajeToast("Error con FB",'danger');
        console.log(err);
        this.controlCarga.ocultarLoader();
      }
      
      
    }
    async getCurrentToken() {    
      const result = await this.fbLogin.getCurrentAccessToken();
   
      if (result.accessToken) {
        this.token = result.accessToken;
        await this.loadUserData();
      } else {
        this.toast.mensajeToast("No se pudo traer la información de FB",'danger');
        // Not logged in.
      } 
    }
   
    async loadUserData() {   
      try{ 
        this.http.post(`${ base_url }/api/login/fb-data`, {
          userID: this.token.userId,
          token: this.token.token
        } ).subscribe((data: any) => {
          console.log('fblogin - loadUserData - ok :fb login | ', data);
          this.user = data.fb;
          this.jugadorService.guardarLocalStorage( data.token );
          
          this.controlCarga.ocultarLoader();
          this.router.navigate(['/home']);
        }, (err) => {
          this.controlCarga.ocultarLoader(); 
          this.toast.mensajeToast("Error con FB",'danger'); 
          console.log('fblogin - loadUserData - err : error al login | ', err);
        });  
      }catch(err){
        this.controlCarga.ocultarLoader();
      }
    }
   
    async logout() {
      await this.fbLogin.logout();
      this.user = null;
      this.token = null;
    }
    /* fin fb login */
  
}
