import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { GetCoinsPageRoutingModule } from './get-coins-routing.module';

import { GetCoinsPage } from './get-coins.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    GetCoinsPageRoutingModule
  ],
  declarations: [GetCoinsPage]
})
export class GetCoinsPageModule {}
