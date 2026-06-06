import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { MyBoardsPage } from './my-boards.page';

const routes: Routes = [
  {
    path: '',
    component: MyBoardsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MyBoardsPageRoutingModule {}
