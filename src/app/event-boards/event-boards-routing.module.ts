import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { EventBoardsPage } from './event-boards.page';

const routes: Routes = [
  {
    path: '',
    component: EventBoardsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EventBoardsPageRoutingModule {}
