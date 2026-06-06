import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators, FormGroup} from '@angular/forms';
import { MenuController } from '@ionic/angular';
import { Location } from "@angular/common";
import { ToastController } from '@ionic/angular';
import { JugadorService } from 'src/services/jugador.service';
import { ControlDeCarga } from 'src/shared/funciones';
import { Router } from '@angular/router';

@Component({
  selector: 'app-restore',
  templateUrl: './restore.page.html',
  styleUrls: ['./restore.page.scss'],
})
export class RestorePage implements OnInit {

  private controlDeCarga = new ControlDeCarga(); 
  public paso = 'A';
  public tokenValido = true;

  public formASubmitted = false;
  public formBSubmitted = false;
  public formCSubmitted = false;

  public recoverFormA = this.fb.group({
    email:          ['' ,  [ Validators.required, Validators.email ] ], 
  } ); 
  public recoverFormB = this.fb.group({
    token:          ['' , [ Validators.required ] ], 
  } ); 
  public recoverFormC = this.fb.group({
    password:          ['' , [ Validators.required, Validators.minLength(5) ] ], 
    password2:          ['' , [ Validators.required ] ], 
  }, {
    validators: this.passwordsIguales('password', 'password2')
  } ); 

  constructor(
    private router: Router,
    private location: Location, 
    private fb: FormBuilder,   
    public menuCtrl: MenuController,
    public toastController: ToastController,
    private jugadorService: JugadorService
  ) { }

  ngOnInit() {
    let cadena = "";
    for(let i = 16; i <101; i++){
      cadena += `{ idNumero: 'D${ i }', valor:${ i } },\n`
    }
    console.log(cadena);
  }
  ionViewWillEnter(){
    this.pasoA(); 
  }
  pasoA(){
    this.paso = 'A';
  }
  pasoB(){
    this.paso = 'B';
  }
  pasoC(){
    this.paso = 'C';
  }
  pasoD(){
    this.paso = 'D';
  }

  async validarPasoA(){
    this.formASubmitted = true;
    console.log( this.recoverFormA.value );

    if ( this.recoverFormA.invalid ) {
      return;
    }
    await this.controlDeCarga.mostrarLoader('Procesando');
    this.jugadorService.restorePass(this.recoverFormA.value.email).subscribe( (data) => {
      console.log(data);
      this.pasoB();
      this.controlDeCarga.ocultarLoader();
    }, (err) => {
      console.log(err);
      if(err.error.msg){
        this.mensajeError(err.error.msg);
      }else{
        this.mensajeError('Error al enviar el correo');
      }
      this.controlDeCarga.ocultarLoader();
    });
  }
  async validarPasoB(){ 
    this.formBSubmitted = true;
    console.log( this.recoverFormB.value );

    if ( this.recoverFormB.invalid ) {
      return;
    }
    await this.controlDeCarga.mostrarLoader('Procesando');
    this.jugadorService.validarTokenRestore(this.recoverFormB.value.token).subscribe( (data) => {
      console.log(data);
      this.pasoC();
      this.controlDeCarga.ocultarLoader();
    }, (err) => {
      console.log(err);
      this.controlDeCarga.ocultarLoader();
      this.mensajeError('Token inválido');
    });
  }
  async validarPasoC(){
    this.formCSubmitted = true;
    console.log( this.recoverFormC.value );

    if ( this.recoverFormC.invalid ) {
      return;
    }
    await this.controlDeCarga.mostrarLoader('Procesando');
    this.jugadorService.actualizarPasswordRestore(this.recoverFormC.value.password).subscribe( (data) => {
      console.log(data);
      this.pasoD();
      this.controlDeCarga.ocultarLoader();
    }, (err) => {
      console.log(err);
      this.controlDeCarga.ocultarLoader();
      this.mensajeError('Token inválido');
    });
  } 
  async validarPasoD(){
    this.router.navigate(['/login']);
  }
  regresar(){
    this.location.back();
  }

  showMenu(){
    this.menuCtrl.open();
  }
  campoNoValidoA( campo: string ): boolean { 
    if ( this.recoverFormA.get(campo).invalid && this.formASubmitted ) {
      return true;
    } else {
      return false;
    } 
  }
  campoNoValidoB( campo: string ): boolean { 
    if ( this.recoverFormB.get(campo).invalid && this.formBSubmitted ) {
      return true;
    } else {
      return false;
    } 
  }
  campoNoValidoC( campo: string ): boolean { 
    if ( this.recoverFormC.get(campo).invalid && this.formCSubmitted ) {
      return true;
    } else {
      return false;
    } 
  }
  passwordsIguales(pass1Name: string, pass2Name: string ) {

    return ( formGroup: FormGroup ) => {

      const pass1Control = formGroup.get(pass1Name);
      const pass2Control = formGroup.get(pass2Name);

      if ( pass1Control.value === pass2Control.value ) {
        pass2Control.setErrors(null)
      } else {
        pass2Control.setErrors({ noEsIgual: true })
      }


    }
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
 
}
