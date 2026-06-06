import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router'; 
import { tap, map, catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import jwt_decode from "jwt-decode";

import { environment } from '../environments/environment';
const base_url = environment.base_url;

@Injectable({
  providedIn: 'root'
})
export class JugadorService {

  private correoRestore = "";
  private tokenRestore = "";

    constructor( 
        private router: Router, 
        private http: HttpClient, 
    ) { }

    get figura(): string{
      return localStorage.getItem('figura') || 'frijol';
    }
    get audio(): string{
      return localStorage.getItem('audio') || 'mujer2';
    }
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

    guardarFigura(figura: string){
      localStorage.setItem('figura', figura );
    }
    guardarAudio(audio: string){
      localStorage.setItem('audio', audio );
    }

    inciarSesion(formData: any){
        return this.http.post(`${ base_url }/api/login`, formData )
                .pipe(
                    tap( (resp: any) => {
                        this.guardarLocalStorage( resp.token );
                    })
                )
    }

    loginAnonimo(){
        return this.http.post(`${ base_url }/api/login/anonymous`, {} )
                .pipe(
                    tap( (resp: any) => {
                        this.guardarLocalStorage( resp.token );
                    })
                )
    }
    
    crearJugador(formData: any) { 
        return this.http.post(`${ base_url }/api/registro`, formData )
                .pipe(
                    tap( (resp: any) => {
                        this.guardarLocalStorage( resp.token );
                    })
                )

    } 
    
    actualizarJugador(formData: any) { 
        return this.http.put(`${ base_url }/api/jugador`, formData, this.headers )
    } 

    cargarInformacionJugador(){
        return this.http.get(`${ base_url }/api/jugador`, this.headers );
    }
    traerMonedasJugador(){
        return this.http.get(`${ base_url }/api/get-monedas`, this.headers );
    }

    guardarLocalStorage( token: string ) { 
        localStorage.setItem('token', token );  
    } 

    cerrarSesion() { 
        localStorage.removeItem('token');
        localStorage.removeItem('tableros');
    }

    guaradarRecordar(email: String, password: String){ 
        let coded = btoa(JSON.stringify({ email: email, password: password, remember: true }));
        localStorage.setItem('sp', coded);
    }
    quitarRecordar(){ 
        localStorage.removeItem('sp');
    }

  leerUsr(){
    let coded = localStorage.getItem('sp');
    if(coded === null){
      return JSON.parse('{"email":"","password":"","remember":false}');
    }
    return JSON.parse(atob(coded)); 
  }

  getIdJugador(){
    return this.getDecodedAccessToken().uid || '';
  }
  getNombreJugador(){
    return this.getDecodedAccessToken().nombre || 0;
  }
  getMonedasJugador(){
    return this.getDecodedAccessToken().monedas || 0;
  }
  getTipoJugador(){
    return this.getDecodedAccessToken().eid || 'USER';
  }
  getDecodedAccessToken(): any {
    try{
        return jwt_decode( this.token ) || {
            uid: '',
            eid: '',
            email: '',
            nombre: '',
            monedas: 0};
    }
    catch(Error){
        return {
            uid: '',
            eid: '',
            email: '',
            nombre: '',
            monedas: 0}; 
    }
  }

  cambiarCupon( codigo: string ){
    return this.http.post(`${ base_url }/api/cambia-codigo`,{ codigo: codigo }, this.headers );
  }

  
  validarToken() {   
    return this.http.get(`${ base_url }/api/login/renew-client`, this.headers ).pipe(map(( resp: any ) => {   
      this.guardarLocalStorage( resp.token);
      return (true);
    }),
    catchError( (error) => {
      this.router.navigate(['/login']);
      return of(false);
    })); 
  }

  restorePass(correo: string){
    this.correoRestore = correo;
    return this.http.post(`${ base_url }/api/mail`, { correo: correo }, this.headers);
  }
  validarTokenRestore( token: string ){
    this.tokenRestore = token;
    return this.http.post(`${ base_url }/api/mail/restore`, { correo: this.correoRestore, token: token }, this.headers);
  }
  actualizarPasswordRestore( password: string ){
    return this.http.post(`${ base_url }/api/mail/restore-pass`, { correo: this.correoRestore, token: this.tokenRestore, password }, this.headers);
  }
}
