import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AlertController, NavController, ToastController } from '@ionic/angular';
import { ChamadosService, Chamado } from '../../services/chamados';

/**
 * DetalheChamadoPage — Exibe todas as informações de um chamado específico.
 */
@Component({
  standalone: false,
  selector: 'app-detalhe-chamado',
  templateUrl: './detalhe-chamado.page.html',
  styleUrls: ['./detalhe-chamado.page.scss'],
})
export class DetalheChamadoPage implements OnInit {

  chamado: Chamado | undefined;

  constructor(
    private route: ActivatedRoute,
    private navCtrl: NavController,
    private chamadosService: ChamadosService,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController
  ) { }

  ngOnInit(): void {
    this.carregarChamado();
  }

  ionViewWillEnter(): void {
    this.carregarChamado();
  }

  carregarChamado(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      const id = parseInt(idParam, 10);
      this.chamado = this.chamadosService.obterChamadoPorId(id);
    }
  }

  irParaAtualizarStatus(): void {
    if (this.chamado) {
      this.navCtrl.navigateForward(['/atualizar-status', this.chamado.id]);
    }
  }

  voltarParaLista(): void {
    this.navCtrl.navigateBack('/lista-chamados');
  }

  async confirmarExclusao(): Promise<void> {
    const alert = await this.alertCtrl.create({
      header: 'Excluir Chamado',
      message: `Deseja excluir o chamado "${this.chamado?.titulo}"? Esta ação não pode ser desfeita.`,
      cssClass: 'custom-alert',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Excluir',
          cssClass: 'alert-btn-danger',
          handler: () => { this.excluirChamado(); }
        }
      ]
    });
    await alert.present();
  }

  private async excluirChamado(): Promise<void> {
    if (this.chamado) {
      this.chamadosService.excluirChamado(this.chamado.id);

      const toast = await this.toastCtrl.create({
        message: 'Chamado excluído com sucesso.',
        duration: 2000,
        position: 'top',
        color: 'danger',
        icon: 'trash-outline'
      });
      await toast.present();

      this.navCtrl.navigateBack('/lista-chamados');
    }
  }

  formatarData(data: string): string {
    if (!data) return '—';
    const partes = data.split('-');
    if (partes.length !== 3) return data;
    return `${partes[2]}/${partes[1]}/${partes[0]}`;
  }

  getStatusClasse(status: string): string {
    const mapa: { [key: string]: string } = {
      'Aberto': 'aberto',
      'Em atendimento': 'em-atendimento',
      'Concluído': 'concluido',
      'Cancelado': 'cancelado'
    };
    return mapa[status] || 'aberto';
  }

  getPrioridadeClasse(prioridade: string): string {
    const mapa: { [key: string]: string } = {
      'Baixa': 'baixa',
      'Média': 'media',
      'Alta': 'alta',
      'Urgente': 'urgente'
    };
    return mapa[prioridade] || 'baixa';
  }
}
