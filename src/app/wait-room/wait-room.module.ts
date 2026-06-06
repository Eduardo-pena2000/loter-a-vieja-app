import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { WaitRoomPageRoutingModule } from './wait-room-routing.module';

import { WaitRoomPage } from './wait-room.page';
import { ComponentsModule } from '../components/components.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    WaitRoomPageRoutingModule,
    ComponentsModule
  ],
  declarations: [WaitRoomPage]
})
export class WaitRoomPageModule {}
