import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuComponent } from './menu/menu.component';
import { IonicModule } from '@ionic/angular';
import { ListarFreeComponent } from './listar-free/listar-free.component';
import { ListarOpcionesComponent } from './listar-opciones/listar-opciones.component';
import { ListarVipComponent } from './listar-vip/listar-vip.component';
import { NuevoTableroComponent } from './nuevo-tablero/nuevo-tablero.component'; 
import { RouterModule } from '@angular/router';
import { ListarTablerosComponent } from './listar-tableros/listar-tableros.component';
import { TablerosJuegoComponent } from './tableros-juego/tableros-juego.component';
import { JugadoresSalaComponent } from './jugadores-sala/jugadores-sala.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms'; 
import { ControlesAdminComponent } from './controles-admin/controles-admin.component';
import { ControlesJuegoAdminComponent } from './controles-juego-admin/controles-juego-admin.component';
import { ControlesJugadorComponent } from './controles-jugador/controles-jugador.component';
import { SeleccionaTableroJuegoComponent } from './selecciona-tablero-juego/selecciona-tablero-juego.component';
import { JuegoTablerosComponent } from './juego-tableros/juego-tableros.component';
import { OpcionesMenuComponent } from './opciones-menu/opciones-menu.component';
import { NuevoTableroJuegoComponent } from './nuevo-tablero-juego/nuevo-tablero-juego.component';
import { ControlesJuegoJugadorComponent } from './controles-juego-jugador/controles-juego-jugador.component';
import { MostrarGanadorComponent } from './mostrar-ganador/mostrar-ganador.component';
import { MostrarPerdedorComponent } from './mostrar-perdedor/mostrar-perdedor.component';
import { EditarTableroJuegoComponent } from './editar-tablero-juego/editar-tablero-juego.component';
import { MostrarGanadoresComponent } from './mostrar-ganadores/mostrar-ganadores.component';
import { PersonalizarComponent } from './personalizar/personalizar.component';
import { ListarGananciasVipComponent } from './listar-ganancias-vip/listar-ganancias-vip.component';



@NgModule({
  declarations: [
    MenuComponent,
    ListarFreeComponent,
    ListarOpcionesComponent,
    ListarVipComponent,
    NuevoTableroComponent,
    ListarTablerosComponent,
    TablerosJuegoComponent,
    JugadoresSalaComponent,
    ControlesAdminComponent,
    ControlesJuegoAdminComponent,
    ControlesJugadorComponent,
    SeleccionaTableroJuegoComponent,
    JuegoTablerosComponent,
    OpcionesMenuComponent,
    NuevoTableroJuegoComponent,
    ControlesJuegoJugadorComponent,
    MostrarGanadorComponent,
    MostrarPerdedorComponent,
    EditarTableroJuegoComponent,
    MostrarGanadoresComponent,
    PersonalizarComponent,
    ListarGananciasVipComponent
  ],
  exports: [
    MenuComponent,
    ListarFreeComponent,
    ListarOpcionesComponent,
    ListarVipComponent,
    NuevoTableroComponent,
    ListarTablerosComponent, 
    TablerosJuegoComponent,
    JugadoresSalaComponent,
    ControlesAdminComponent,
    ControlesJuegoAdminComponent,
    ControlesJugadorComponent, 
    SeleccionaTableroJuegoComponent,
    JuegoTablerosComponent,
    OpcionesMenuComponent,
    NuevoTableroJuegoComponent,
    ControlesJuegoJugadorComponent,
    MostrarGanadorComponent,
    MostrarPerdedorComponent,
    EditarTableroJuegoComponent,
    MostrarGanadoresComponent,
    PersonalizarComponent,
    ListarGananciasVipComponent
  ],
  imports: [
    CommonModule,
    IonicModule,
    RouterModule,
    FormsModule, 
    ReactiveFormsModule
  ]
})
export class ComponentsModule { 
  constructor(){
    console.log("Crear modulo componentes")
  }
}
