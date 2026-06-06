import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { JuegoService } from '../../services/juego.service';

@Component({
  selector: 'app-event-boards',
  templateUrl: './event-boards.page.html',
  styleUrls: ['./event-boards.page.scss'],
})
export class EventBoardsPage implements OnInit {

  public mostrar = 'tableros';
  constructor(
    public juegoService: JuegoService,
    private router: Router,
  ) { }

  ngOnInit() {
  }
  salir(){
    this.router.navigate(['/home']);
  }
  cambiarVentanaF(nombreVentana){
    this.mostrar = nombreVentana;

    console.log('cambiarVentanaF', this.mostrar);
  }

}
