import { NgModule, NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';

import { IonicModule, IonicRouteStrategy } from '@ionic/angular';

import { StatusBar } from '@ionic-native/status-bar/ngx';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { ComponentsModule } from './components/components.module';
import { CommonModule } from '@angular/common';

import { HttpClientModule } from '@angular/common/http';

import { SocketIoModule, SocketIoConfig } from 'ngx-socket-io';
import { environment } from '../environments/environment';     

import { ScreenOrientation } from '@ionic-native/screen-orientation/ngx'; 
import { NativeAudio } from '@ionic-native/native-audio/ngx';

import { GooglePlus } from '@ionic-native/google-plus/ngx';
import { OneSignal } from '@ionic-native/onesignal/ngx';
import { SwiperModule } from 'swiper/angular';

const config: SocketIoConfig = { 
  url: environment.base_url , 
  options: {} 
};

@NgModule({
  declarations: [AppComponent ],
  entryComponents: [],
  imports: [
    CommonModule,
    BrowserModule, 
    IonicModule.forRoot(), 
    AppRoutingModule,
    ComponentsModule, 
    HttpClientModule,
    SocketIoModule.forRoot(config),
    SwiperModule, 
  ],
  providers: [
    OneSignal,
    StatusBar,
    ScreenOrientation,
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },  
    NativeAudio,
    GooglePlus,
  ],
  exports:[ 
    ComponentsModule, 
  ],
  bootstrap: [AppComponent],
  schemas: [
    CUSTOM_ELEMENTS_SCHEMA,
    NO_ERRORS_SCHEMA
  ]
})
export class AppModule {}
