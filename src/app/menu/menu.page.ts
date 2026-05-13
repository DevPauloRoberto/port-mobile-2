import { Component } from '@angular/core';
import { AlertController, NavController } from '@ionic/angular';
import { ChamadosService } from '../services/chamados';

/**
 * MenuPage — Tela principal do aplicativo após login.
 * Usa NavController (não Router) para navegar — é o que o ion-router-outlet exige.
 */
@Component({
    standalone: false,
    selector: 'app-menu',
    templateUrl: './menu.page.html',
    styleUrls: ['./menu.page.scss'],
})
export class MenuPage {

    /** Nome do usuário logado */
    nomeUsuario = '';

    /** Estatísticas rápidas para exibição no topo */
    totalChamados = 0;
    tecnicosAtivos = 0;
    chamadosAbertos = 0;

    constructor(
        private chamadosService: ChamadosService,
        private navCtrl: NavController,
        private alertCtrl: AlertController
    ) { }

    ionViewWillEnter(): void {
        console.log('🏠 [MENU] ionViewWillEnter');
        this.carregarDados();
    }

    /**
     * Carrega informações do usuário e estatísticas rápidas.
     */
    carregarDados(): void {
        this.nomeUsuario = this.chamadosService.getUsuarioLogado();
        this.totalChamados = this.chamadosService.getTotalChamados();
        this.tecnicosAtivos = this.chamadosService.getTotalTecnicosAtivos();

        const resumoStatus = this.chamadosService.getResumoStatus();
        this.chamadosAbertos = (resumoStatus['Aberto'] || 0) + (resumoStatus['Em atendimento'] || 0);
    }

    /**
     * Navega para a rota usando NavController — dispara a transição real do Ionic.
     * @param rota Caminho de navegação
     */
    navegar(rota: string): void {
        console.log(`🔗 [MENU] navCtrl.navigateForward("${rota}")`);
        this.navCtrl.navigateRoot(rota);
    }

    /**
     * Exibe um alerta de confirmação antes de fazer logout.
     */
    async sair(): Promise<void> {
        const alert = await this.alertCtrl.create({
            header: 'Sair do Sistema',
            message: 'Tem certeza que deseja encerrar a sessão?',
            cssClass: 'custom-alert',
            buttons: [
                {
                    text: 'Cancelar',
                    role: 'cancel',
                    cssClass: 'alert-btn-cancel'
                },
                {
                    text: 'Sair',
                    cssClass: 'alert-btn-confirm',
                    handler: () => {
                        this.chamadosService.logout();
                        this.navCtrl.navigateRoot('/login');
                    }
                }
            ]
        });
        await alert.present();
    }
}
