import { Component, OnInit } from '@angular/core';
import { Output, EventEmitter } from '@angular/core';
import { TablerosService } from '../../../services/tableros.service';

@Component({
  selector: 'app-listar-tableros',
  templateUrl: './listar-tableros.component.html',
  styleUrls: ['./listar-tableros.component.scss'],
})
export class ListarTablerosComponent implements OnInit {

  @Output() cambiarVentana = new EventEmitter<string>(); 

  public listarTableros = [ 
  ];
  
  constructor(
    public tablerosService: TablerosService
  ) { 
     
  }
  
  ngOnInit() {}
  
  nuevoTablero(){
    this.tablerosService.setTableroEditar( '' );
    this.cambiarVentana.emit('nuevo');
  }
  editarTablero( idTablero ){
    console.log("Usar tablero", idTablero);
    this.tablerosService.setTableroEditar( idTablero );
    this.cambiarVentana.emit('nuevo');
  }
  usarTablero(idTablero:string){
    this.tablerosService.usarTablero(idTablero)
  }
}
