import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PersonalizePageRoutingModule } from './personalize-routing.module';

import { PersonalizePage } from './personalize.page';
import { ComponentsModule } from '../components/components.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PersonalizePageRoutingModule,
    ReactiveFormsModule,
    ComponentsModule
  ],
  declarations: [PersonalizePage]
})
export class PersonalizePageModule {}
