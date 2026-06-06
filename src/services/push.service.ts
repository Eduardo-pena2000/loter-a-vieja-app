import { Injectable } from '@angular/core';
import { OneSignal } from '@ionic-native/onesignal/ngx';
import { environment } from '../environments/environment'; 
import { Router } from '@angular/router'; 
const DEFAULTS = environment.one_signal; 

@Injectable({
  providedIn: 'root'
})
export class PushService {

  userId: string;

  constructor(
    private oneSignal: OneSignal, 
  ) { }

  configuracionInicial(){
    this.oneSignal.startInit(DEFAULTS.ONESIGNAL_APP_ID, DEFAULTS.FIREBASE_ID_REMITENTE);
    this.oneSignal.inFocusDisplaying(this.oneSignal.OSInFocusDisplayOption.InAppAlert);
    
    this.oneSignal.handleNotificationReceived().subscribe(( noti ) => {
    // do something when notification is received
      console.log("Notificacion Recibida", noti );
    });
    this.oneSignal.handleNotificationOpened().subscribe((noti) => {
      // do something when a notification is opened
      console.log("Notificacion abierta", noti ); 
    });
     
    // Obtener ID del suscriptor
    this.oneSignal.getIds().then( info => {
      this.userId = info.userId || '';
      console.log('OneSignal | USER ID: ',this.userId);
    });
    
    this.oneSignal.endInit();
  }
  
  async getUserIdOneSignal() {
    console.log('Cargando userId');
    // Obtener ID del suscriptor
    const info = await this.oneSignal.getIds();
    this.userId = info.userId;
    return info.userId;
  }
}
