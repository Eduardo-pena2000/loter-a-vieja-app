import { Component, OnInit } from '@angular/core';
import { MenuController } from '@ionic/angular';
import { Location } from "@angular/common";;
import { Router } from '@angular/router';
import { JugadorService } from '../../services/jugador.service';
import { Toast } from 'src/shared/funciones';

@Component({
  selector: 'app-get-coins',
  templateUrl: './get-coins.page.html',
  styleUrls: ['./get-coins.page.scss'],
})
export class GetCoinsPage implements OnInit {
  public toast = new Toast();
  constructor(
    private location: Location,
    private router: Router,
    public jugadorService: JugadorService,
    private menuCtrl: MenuController,
  ) { }

  ngOnInit() {
  }

  dameMonedas(){
    this.jugadorService.traerMonedasJugador().subscribe( async (resp:any) => {
      if(resp.ok){
        this.jugadorService.guardarLocalStorage( resp.token );
        this.toast.mensajeToast('Monedas cargadas correctamente', 'success');
        this.router.navigate(['/home']);
      }else{
        this.toast.mensajeToast('Error al cargar monedas', 'danger');
      }
    }, err => {
      console.log("Error", err.error);  
    });

    
  }
  regresar(){
    this.location.back();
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
