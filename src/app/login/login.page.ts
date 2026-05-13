import { Component } from '@angular/core';
import { NavController } from '@ionic/angular';
import { ChamadosService } from '../services/chamados';

/**
 * LoginPage — Tela de autenticação do usuário.
 * Valida se usuário e senha foram preenchidos antes de permitir acesso.
 */
@Component({
    standalone: false,
    selector: 'app-login',
    templateUrl: './login.page.html',
    styleUrls: ['./login.page.scss'],
})
export class LoginPage {

    /** Campos do formulário via ngModel */
    usuario = '';
    senha = '';

    /** Controles de estado da tela */
    tentouEntrar = false;
    erroLogin = false;
    carregando = false;
    mostrarSenha = false;

    constructor(
        private chamadosService: ChamadosService,
        private navCtrl: NavController
    ) { }

    /**
     * Alterna a visibilidade da senha.
     */
    toggleSenha(): void {
        this.mostrarSenha = !this.mostrarSenha;
    }

    /**
     * Tenta realizar o login.
     * Valida se os campos estão preenchidos e chama o service.
     */
    fazerLogin(): void {
        this.tentouEntrar = true;
        this.erroLogin = false;

        // Validação: ambos os campos devem estar preenchidos
        if (!this.usuario.trim() || !this.senha.trim()) {
            this.erroLogin = true;
            console.warn('❌ Login inválido - campos vazios');
            return;
        }

        // Simula tempo de carregamento para melhor UX
        this.carregando = true;
        console.log('⏳ Iniciando login com usuário:', this.usuario);

        setTimeout(() => {
            const sucesso = this.chamadosService.login(this.usuario, this.senha);

            this.carregando = false;

            if (sucesso) {
                console.log('✅ Login bem-sucedido, navegando para menu');
                this.navCtrl.navigateRoot('/menu');
            } else {
                this.erroLogin = true;
                console.error('❌ Login falhou');
            }
        }, 800);
    }
}
