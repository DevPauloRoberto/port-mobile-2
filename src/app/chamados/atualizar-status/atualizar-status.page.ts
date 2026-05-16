import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NavController, ToastController } from '@ionic/angular';
import { ChamadosService, Chamado } from '../../services/chamados';

/**
 * AtualizarStatusPage — Permite alterar o status de um chamado e registrar observação.
 */
@Component({
  standalone: false,
  selector: 'app-atualizar-status',
  templateUrl: './atualizar-status.page.html',
  styleUrls: ['./atualizar-status.page.scss'],
})
export class AtualizarStatusPage implements OnInit {

  chamadoId: number = 0;
  chamado: Chamado | undefined;
  novoStatus = '';
  observacao = '';
  tentou = false;

  statusOptions = [
    { valor: 'Aberto', icone: 'radio-button-on-outline', classe: 'aberto' },
    { valor: 'Em atendimento', icone: 'sync-outline', classe: 'em-atendimento' },
    { valor: 'Concluído', icone: 'checkmark-circle-outline', classe: 'concluido' },
    { valor: 'Cancelado', icone: 'close-circle-outline', classe: 'cancelado' }
  ];

  constructor(
    private route: ActivatedRoute,
    private navCtrl: NavController,
    private chamadosService: ChamadosService,
    private toastCtrl: ToastController
  ) { }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.chamadoId = parseInt(idParam, 10);
      this.chamado = this.chamadosService.obterChamadoPorId(this.chamadoId);
      if (this.chamado) {
        this.novoStatus = this.chamado.status;
        this.observacao = this.chamado.observacao || '';
      }
    }
  }

  async salvarStatus(): Promise<void> {
    this.tentou = true;

    if (!this.novoStatus) return;

    this.chamadosService.atualizarStatus(this.chamadoId, this.novoStatus, this.observacao);

    const toast = await this.toastCtrl.create({
      message: 'Status atualizado com sucesso!',
      duration: 2500,
      position: 'top',
      color: 'success',
      icon: 'checkmark-circle-outline'
    });
    await toast.present();

    this.navCtrl.navigateRoot(['/detalhe-chamado', this.chamadoId]);
  }

  cancelar(): void {
    this.navCtrl.navigateRoot(['/detalhe-chamado', this.chamadoId]);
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
}
