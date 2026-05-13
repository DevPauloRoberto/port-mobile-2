import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { DetalheChamadoPage } from './detalhe-chamado.page';

const routes: Routes = [
  {
    path: '',
    component: DetalheChamadoPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DetalheChamadoPageRoutingModule {}
