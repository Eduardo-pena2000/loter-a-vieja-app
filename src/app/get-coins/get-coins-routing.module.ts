import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { GetCoinsPage } from './get-coins.page';

const routes: Routes = [
  {
    path: '',
    component: GetCoinsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class GetCoinsPageRoutingModule {}
