import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { WaitRoomPage } from './wait-room.page';

const routes: Routes = [
  {
    path: '',
    component: WaitRoomPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})

export class WaitRoomPageRoutingModule {}
