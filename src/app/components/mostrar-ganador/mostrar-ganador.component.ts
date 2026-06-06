import { Component,  OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { Components } from '@ionic/core';

@Component({
  selector: 'app-mostrar-ganador',
  templateUrl: './mostrar-ganador.component.html',
  styleUrls: ['./mostrar-ganador.component.scss'],
})
export class MostrarGanadorComponent implements OnInit {
 
  constructor(
    private modalCtrl: ModalController
  ) { }

  ngOnInit() {}

  cerrarModal(){ 
    // using the injected ModalController this page
    // can "dismiss" itself and optionally pass back data
    this.modalCtrl.dismiss({
      'dismissed': true
    });
  }
}
