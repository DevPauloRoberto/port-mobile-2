import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { DetalheChamadoPageRoutingModule } from './detalhe-chamado-routing.module';

import { DetalheChamadoPage } from './detalhe-chamado.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    DetalheChamadoPageRoutingModule
  ],
  declarations: [DetalheChamadoPage]
})
export class DetalheChamadoPageModule {}
