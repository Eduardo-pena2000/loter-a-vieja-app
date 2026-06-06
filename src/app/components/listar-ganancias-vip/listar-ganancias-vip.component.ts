import { Component, OnInit, Input } from '@angular/core';
import { NavParams } from '@ionic/angular'; 
import { ModalController } from '@ionic/angular';
import { Components } from '@ionic/core';

@Component({
  selector: 'app-listar-ganancias-vip',
  templateUrl: './listar-ganancias-vip.component.html',
  styleUrls: ['./listar-ganancias-vip.component.scss'],
})
export class ListarGananciasVipComponent implements OnInit {

  public ganadores: any[];  
  public idJugador: string;  
  constructor( 
    public navParams: NavParams
  ) { 
    this.idJugador = navParams.get('idJugador'); 
    this.ganadores = navParams.get('ganadores');
    
    
    console.log('this.idJugador ',this.idJugador);
    console.log('todosGanadores ',this.ganadores);

    

    console.log(this.ganadores);
    console.log( this.idJugador );
   }

  ngOnInit() {}

  listaGanancias(){
     let misGanancias = this.ganadores.filter( ganador => {
      if(ganador.idJugador == this.idJugador){
        return true;
      }else{
        return false;
      }
    });
    let apariciones = [];
    let gan = [];
    for(let i = 0; i < misGanancias.length; i++){
      if( !apariciones.includes(misGanancias[i].tirada) ){
          apariciones.push( misGanancias[i].tirada );
          gan.push(misGanancias[i]);
      }
    }
    return gan;
  }

  ganadoresTirada(noTirada: number) {
    let ganadores = 0;
    let idsGanadores = [];
    for(let i = 0; i < this.ganadores.length; i++){
      if(this.ganadores[i].tirada == noTirada){
        let idGanador = this.ganadores[i].idJugador;
        
        if(!idsGanadores.includes( idGanador ) ){
          ganadores++;
          idsGanadores.push( idGanador );
        }
      }
    }
    if(ganadores < 1){
      ganadores = 1;
    }
    return { ganadores, idsGanadores };
  }

}
