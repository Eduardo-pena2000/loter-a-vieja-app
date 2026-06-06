import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { EventBoardsPageRoutingModule } from './event-boards-routing.module';

import { EventBoardsPage } from './event-boards.page';
import { ComponentsModule } from '../components/components.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    EventBoardsPageRoutingModule,
    ComponentsModule
  ],
  declarations: [EventBoardsPage]
})
export class EventBoardsPageModule {}
