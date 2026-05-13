import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { MenuPage } from './menu.page';

/**
 * MenuPageRoutingModule
 * O menu é uma página simples — todas as rotas filhas estão no AppRoutingModule.
 */
const routes: Routes = [
    {
        path: '',
        component: MenuPage
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
})
export class MenuPageRoutingModule { }
