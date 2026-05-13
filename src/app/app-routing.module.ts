import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './guards/auth-guard';

/**
 * Rotas do aplicativo.
 * Rotas protegidas exigem autenticação via AuthGuard.
 */
const routes: Routes = [
    // Rota padrão — redireciona para login
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },

    // Tela de login (pública)
    {
        path: 'login',
        loadChildren: () => import('./login/login.module').then(m => m.LoginPageModule)
    },

    // Menu principal (protegido)
    {
        path: 'menu',
        loadChildren: () => import('./menu/menu.module').then(m => m.MenuPageModule),
        canActivate: [AuthGuard]
    },

    // ── Chamados ────────────────────────────────────────────────────────

    {
        path: 'cadastro-chamado',
        loadChildren: () => import('./chamados/cadastro-chamado/cadastro-chamado.module').then(m => m.CadastroChamadoPageModule),
        canActivate: [AuthGuard]
    },
    {
        path: 'lista-chamados',
        loadChildren: () => import('./chamados/lista-chamados/lista-chamados.module').then(m => m.ListaChamadosPageModule),
        canActivate: [AuthGuard]
    },
    {
        path: 'detalhe-chamado/:id',
        loadChildren: () => import('./chamados/detalhe-chamado/detalhe-chamado.module').then(m => m.DetalheChamadoPageModule),
        canActivate: [AuthGuard]
    },
    {
        path: 'atualizar-status/:id',
        loadChildren: () => import('./chamados/atualizar-status/atualizar-status.module').then(m => m.AtualizarStatusPageModule),
        canActivate: [AuthGuard]
    },

    // ── Técnicos ────────────────────────────────────────────────────────

    {
        path: 'cadastro-tecnico',
        loadChildren: () => import('./tecnicos/cadastro-tecnico/cadastro-tecnico.module').then(m => m.CadastroTecnicoPageModule),
        canActivate: [AuthGuard]
    },
    {
        path: 'lista-tecnicos',
        loadChildren: () => import('./tecnicos/lista-tecnicos/lista-tecnicos.module').then(m => m.ListaTecnicosPageModule),
        canActivate: [AuthGuard]
    },

    // ── Páginas informativas ─────────────────────────────────────────────

    {
        path: 'resumo',
        loadChildren: () => import('./resumo/resumo.module').then(m => m.ResumoPageModule),
        canActivate: [AuthGuard]
    },
    {
        path: 'sobre',
        loadChildren: () => import('./sobre/sobre.module').then(m => m.SobrePageModule),
        canActivate: [AuthGuard]
    },

    // Rota coringa — redireciona para login
    {
        path: '**',
        redirectTo: 'login'
    }
];

@NgModule({
    imports: [
        RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
    ],
    exports: [RouterModule]
})
export class AppRoutingModule { }
