import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { NewFreeRoomPageRoutingModule } from './new-free-room-routing.module';

import { NewFreeRoomPage } from './new-free-room.page';
import { ComponentsModule } from '../components/components.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    NewFreeRoomPageRoutingModule,
    ComponentsModule
  ],
  declarations: [NewFreeRoomPage]
})
export class NewFreeRoomPageModule {}
