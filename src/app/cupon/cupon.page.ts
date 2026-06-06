import { Component, OnInit } from '@angular/core';
import { MenuController } from '@ionic/angular';
import { Router } from '@angular/router';
import { JugadorService } from '../../services/jugador.service';
import { Toast } from 'src/shared/funciones';

@Component({
  selector: 'app-cupon',
  templateUrl: './cupon.page.html',
  styleUrls: ['./cupon.page.scss'],
})
export class CuponPage implements OnInit {

  public toast = new Toast();
  public cupon = '';
  constructor(
    public jugadorService: JugadorService, 
    private menuCtrl: MenuController,
    private router: Router,
  ) { }

  ngOnInit() {
  }

  cambiarCupon(){
    console.log(this.cupon);
    this.jugadorService.cambiarCupon(this.cupon).subscribe(
      (data: any) => {
        if( data.ok ) {
          this.jugadorService.guardarLocalStorage( data.token );
          this.toast.mensajeToast('Cupón cambiado correctamente', 'success');
          this.cupon = '';
          this.router.navigate(['/home']);
        } else {
          this.toast.mensajeToast(data.msg, 'danger');
        }
      },
      (err: any) => {
        let mensaje = err.error.msg;
        this.toast.mensajeToast('' + mensaje , 'danger');
      }
    );
  }

  
  showMenu(){
    console.log("Click menu");
    this.menuCtrl.toggle();
  }
  closeMenu(){
    console.log("Click menu");
    this.menuCtrl.close();
  }
}
