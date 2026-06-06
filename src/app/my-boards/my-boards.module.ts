import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { MyBoardsPageRoutingModule } from './my-boards-routing.module';

import { MyBoardsPage } from './my-boards.page';
import { ComponentsModule } from '../components/components.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MyBoardsPageRoutingModule,
    ComponentsModule
  ],
  declarations: [MyBoardsPage]
})
export class MyBoardsPageModule {}
