import { Component, OnInit } from '@angular/core';
import { MenuController } from '@ionic/angular';
import { FormBuilder, Validators, } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { JugadorService } from '../../services/jugador.service';
import { TablerosService } from '../../services/tableros.service';
import { FbloginService } from '../../services/fblogin.service';
import { GoogleloginService } from '../../services/googlelogin.service';
import { ControlDeCarga } from 'src/shared/funciones';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {


  public controlDeCarga = new ControlDeCarga(); 
  public formSubmitted = false;
  public loginForm = this.fb.group({
    email:          ['' , [ Validators.required ] ],
    password:       ['' ],
    guardarUsuario: ['' ],
  } ); 

  constructor(
    private router: Router,
    private menuCtrl: MenuController,
    private fb: FormBuilder,   
    private jugadorService: JugadorService,
    private tablerosService: TablerosService,
    public toastController: ToastController,
    public fbLogin: FbloginService,
    public googleLogin: GoogleloginService,
  ) {
  }


  showMenu(){
    //console.log("Click menu");
    this.menuCtrl.toggle();
  }

  async ngOnInit() {
    await this.controlDeCarga.mostrarLoader('Entrando al juego...');
    this.jugadorService.loginAnonimo().subscribe( async (resp:any) => { 
      this.controlDeCarga.ocultarLoader();
      if( resp.ok ){ 
        await this.menuCtrl.enable(true); 
        if(resp.tableros) {
          for(let i = 0; i < resp.tableros.length; i++ ){
            resp.tableros[i].idTablero = resp.tableros[i]._id;
            delete resp.tableros[i]._id;
          }
          this.tablerosService.actualizarTableros( resp.tableros ) ;
          this.tablerosService.guardarTableros() ;
        }
        await this.home();
      }else{ 
        console.log('Error ',resp.msg); 
        this.mensajeError('Error al iniciar sesión anónima');
      }  
    }, ( estatusError:any ) => {
      this.controlDeCarga.ocultarLoader();
      this.mensajeError( 'Error con el servidor. Revisa tu BD.' );
    });
  }

  home(){
    this.router.navigate(['/home']);
  }

  async iniciarSesion(){
    console.log('LoginPage | iniciarSesion');
    this.formSubmitted = true;
    
    if ( this.loginForm.invalid ) {
      //console.log("Form invalid");
      return;
    }
    await this.controlDeCarga.mostrarLoader('Procesando');
    try{

      await this.jugadorService.inciarSesion( this.loginForm.value )
        .subscribe( async (resp:any) => { 
          this.controlDeCarga.ocultarLoader();
          if( resp.ok ){ 
            
            if(this.loginForm.value.guardarUsuario){ 
              await this.jugadorService.guardarLocalStorage(resp.token);
              this.jugadorService.guaradarRecordar(this.loginForm.value.email,this.loginForm.value.password);
              
              await this.menuCtrl.enable(true); 
              //Cambiamos el _id por idTablero
              for(let i = 0; i < resp.tableros.length; i++ ){
                resp.tableros[i].idTablero = resp.tableros[i]._id;
                delete resp.tableros[i]._id;
              }

              this.tablerosService.actualizarTableros( resp.tableros ) ;
              this.tablerosService.guardarTableros() ;
            }else{
              this.jugadorService.quitarRecordar();
            }
            await this.home();
          }else{ 
            console.log('Error ',resp.msg); 
            this.jugadorService.quitarRecordar();
          }  
        }, ( estatusError:any ) => {
          this.controlDeCarga.ocultarLoader();
          //console.log("Error jugadorService.inciarSesion ", estatusError.error);  
          if(estatusError.error.msg){
            this.mensajeError( estatusError.error.msg );
          }else{
            this.mensajeError( 'Error con el servidor' );
          }
            
          this.jugadorService.quitarRecordar();
        });  
    }catch(err){
      this.controlDeCarga.ocultarLoader();
    }
  }
  
  campoNoValido( campo: string ): boolean {
    
    if ( this.loginForm.get(campo).invalid && this.formSubmitted ) {
      return true;
    } else {
      return false;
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
