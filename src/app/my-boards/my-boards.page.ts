import { Component, OnInit } from '@angular/core'; 
import { MenuController } from '@ionic/angular';
import { Router } from '@angular/router';
import { JugadorService } from 'src/services/jugador.service';

@Component({
  selector: 'app-my-boards',
  templateUrl: './my-boards.page.html',
  styleUrls: ['./my-boards.page.scss'],
})
export class MyBoardsPage implements OnInit {

  public mostrar_pantalla = 'tableros';

  constructor(
    private menuCtrl: MenuController,
    private router: Router,
    public jugadorService: JugadorService,
  ) {

  }
  
  ngOnInit() { 
  }

  cambiarVentanaF(ventana){
    this.mostrar_pantalla = ventana;
  }

  showMenu(){
    console.log("Click menu");
    this.menuCtrl.toggle();
  }
}
