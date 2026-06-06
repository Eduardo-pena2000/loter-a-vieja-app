import { Component,  OnInit, Input } from '@angular/core'; 
import { NavParams } from '@ionic/angular';
import { ModalController } from '@ionic/angular';
import { Components } from '@ionic/core';
import { JuegoService } from '../../../services/juego.service';

@Component({
  selector: 'app-mostrar-ganadores',
  templateUrl: './mostrar-ganadores.component.html',
  styleUrls: ['./mostrar-ganadores.component.scss'],
})
export class MostrarGanadoresComponent implements OnInit {

  @Input() ganadores: any[];  
  public peticion = 'salir';

  constructor(
    private modalCtrl: ModalController, 
    public navParams: NavParams
  ) {
    let ganadoresTemp = navParams.get('ganadores'); 
    console.log(navParams.get('ganadores'));
  }

  ngOnInit() { 
    console.log( this.ganadores );
  }

  seleccion(estatus: string){
    this.peticion = estatus;
    this.cerrarModal();
  } 
 
  cerrarModal(){ 
    // using the injected ModalController this page
    // can "dismiss" itself and optionally pass back data
    this.modalCtrl.dismiss({
      'dismissed': true,
      'peticion': this.peticion
    });
  }
}
