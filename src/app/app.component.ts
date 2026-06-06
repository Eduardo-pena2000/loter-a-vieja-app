import { Component } from '@angular/core';
import { Router }  from '@angular/router';
import { Platform } from '@ionic/angular';
import { PushService } from '../services/push.service';

import { StatusBar } from '@ionic-native/status-bar/ngx'; 
import { ScreenOrientation } from '@ionic-native/screen-orientation/ngx';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss']
})
export class AppComponent {
  
  currentScreenOrientation:string;

  constructor(
    private platform: Platform,
    private statusBar: StatusBar, 
    private screenOrientation: ScreenOrientation,
    public route:Router,
    public pushService: PushService, //Push
  ) {
    this.initializeApp();
    
  }
  setLandscape(){
    this.screenOrientation.lock(this.screenOrientation.ORIENTATIONS.LANDSCAPE);
  }

  setPortrait(){
    this.screenOrientation.lock(this.screenOrientation.ORIENTATIONS.PORTRAIT);
  }
  unlockScreen(){
    this.screenOrientation.unlock();
  }

  initializeApp() {
    //Poner vista 
    this.platform.ready().then(() => {
      try{ 
        this.pushService.configuracionInicial();
        console.log("Nos suscribimos a las notificaciones");
      }catch(err){ 
        console.log("Error al suscribir a notificaciones");
      }
      try{

        this.currentScreenOrientation = this.screenOrientation.type;
        this.setPortrait();
      }catch(err){
        console.log("Error en la orientacion");
      }  
      try{
        this.statusBar.styleDefault();
      }catch(err){
        console.log("Error en statusBar");
      } 
      try{
        //this.route.navigateByUrl('splash');
      }catch(err){
        console.log("Error en splash");
      }
      
      
    });
  }
}
