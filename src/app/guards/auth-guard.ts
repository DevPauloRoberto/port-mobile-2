import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { NavController } from '@ionic/angular';
import { ChamadosService } from '../services/chamados';

/**
 * AuthGuard — Protege rotas que exigem autenticação.
 * Redireciona para /login se o usuário não estiver logado.
 */
@Injectable({
    providedIn: 'root'
})
export class AuthGuard implements CanActivate {

    constructor(
        private chamadosService: ChamadosService,
        private navCtrl: NavController
    ) { }

    canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
        const isLogado = this.chamadosService.isLogado();
        console.log(`🔒 [AUTH GUARD] canActivate para "${state.url}" — isLogado: ${isLogado}`);

        if (isLogado) {
            console.log(`✅ [AUTH GUARD] Acesso permitido para "${state.url}"`);
            return true;
        } else {
            console.warn(`⛔ [AUTH GUARD] Acesso bloqueado — redirecionando para /login`);
            this.navCtrl.navigateRoot('/login');
            return false;
        }
    }
}
