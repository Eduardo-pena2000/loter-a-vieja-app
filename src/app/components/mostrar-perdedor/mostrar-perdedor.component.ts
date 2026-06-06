import { Component,  OnInit, Input } from '@angular/core'; 
import { NavParams } from '@ionic/angular';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-mostrar-perdedor',
  templateUrl: './mostrar-perdedor.component.html',
  styleUrls: ['./mostrar-perdedor.component.scss'],
})
export class MostrarPerdedorComponent implements OnInit {
  
  @Input() ganadores: any[]; 
  @Input() tirada: number; 
  public filtroGanadores: any[] = [];
  constructor(
    private modalCtrl: ModalController,
    public navParams: NavParams
  ) { 
    let ganadoresTemp = navParams.get('ganadores');
    this.tirada = navParams.get('tirada');
    this.filtroGanadores = [];
    this.filtroGanadores = [... ganadoresTemp.filter( ganador => ganador.tirada == this.tirada)];
    console.log('Mostrar perdedor Ganadores:', navParams.get('ganadores'));
    console.log('tirada:', navParams.get('tirada'));
    console.log('ganadoresTemp:', ganadoresTemp);
    console.log('navParams:', navParams);
  }

  ngOnInit() {  
  }

  cerrarModal(){ 
    // using the injected ModalController this page
    // can "dismiss" itself and optionally pass back data
    this.modalCtrl.dismiss({
      'dismissed': true
    });
  }
}
