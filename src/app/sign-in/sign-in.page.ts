import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators, FormGroup} from '@angular/forms';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { JugadorService } from 'src/services/jugador.service';

@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.page.html',
  styleUrls: ['./sign-in.page.scss'],
})
export class SignInPage implements OnInit {

  public formSubmitted = false;
  public registerForm = this.fb.group({
    nombre:         ['' , [ Validators.required ] ],
    email:          ['' , [ Validators.required, Validators.email ] ],
    telefono:       ['' , [  ] ],
    password:       ['' , [ Validators.required, Validators.minLength(5) ] ],
    password2:      ['',  [ Validators.required ] ],
  }, {
    validators: this.passwordsIguales('password', 'password2')
  } );
  
  constructor(
    private router: Router,  
    private fb: FormBuilder,   
    public toastController: ToastController,
    private jugadorService: JugadorService
  ) { }

  ngOnInit() {
  }
  regresar(){
    this.router.navigate(['/login']);
  }
  irHome(){
    this.router.navigate(['/home']); 
  }
  
  crearJugador(){
    this.formSubmitted = true;
    
    if ( this.registerForm.invalid ) {
      console.log("Form invalid");
      return;
    }
    
    this.jugadorService.crearJugador( this.registerForm.value )
      .subscribe( resp => {
        console.log(resp); 
        if( resp.ok ){
            this.irHome()
        }else{
          this.mensajeError("Error"); 
        }  
      }, err => {
        this.mensajeError( err.error.msg );
        console.log("Error", err.error);  
      }); 
  }

  campoNoValido( campo: string ): boolean {
    
    if ( this.registerForm.get(campo).invalid && this.formSubmitted ) {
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
