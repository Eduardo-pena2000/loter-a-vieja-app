
import { Injectable, ɵConsole } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router'; 
import jwt_decode from "jwt-decode";
import { Socket } from 'ngx-socket-io';

import { environment } from '../environments/environment';
const base_url = environment.base_url;

@Injectable({
    providedIn: 'root'
  })
  export class PartidasService {
      
    public partidasFree: any[] = [];
    constructor( 
        private router: Router, 
        private http: HttpClient, 
        private socket: Socket,
    ) { }

    get token(): string {
        return localStorage.getItem('token') || '';
    } 
    
    public get headers() {
        return {
            headers: {
                'x-token': this.token
            }
        }
    }

    cargarJuegosFree(){
        console.log('partidas.service.ts | cargarJuegosFree ');
        this.socket.emit('traer-juegos-free', {   }, ( datosServer ) => {  
            console.log('partidas.service.ts | cargarJuegosFree - estatus-jugador');
            if( datosServer.estatus){ 
                this.partidasFree = datosServer.partidas; 
            } 
        });
    }
    cargarJuegosVIP(){
        return this.http.get(`${ base_url }/api/salas-vip`, this.headers );
    }
}