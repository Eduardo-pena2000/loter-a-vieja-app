import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { NewFreeRoomPage } from './new-free-room.page';

const routes: Routes = [
  {
    path: '',
    component: NewFreeRoomPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class NewFreeRoomPageRoutingModule {}
