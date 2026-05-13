import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { ChamadosService, Chamado, Tecnico } from '../../services/chamados';
import { ToastController } from '@ionic/angular';

/**
 * CadastroChamadoPage — Formulário para registro de novo chamado técnico.
 */
@Component({
  standalone: false,
  selector: 'app-cadastro-chamado',
  templateUrl: './cadastro-chamado.page.html',
  styleUrls: ['./cadastro-chamado.page.scss'],
})
export class CadastroChamadoPage implements OnInit {

  chamado: Omit<Chamado, 'id'> = {
    solicitante: '',
    setor: '',
    titulo: '',
    descricao: '',
    prioridade: '' as any,
    dataAbertura: this.getDataHoje(),
    tecnico: '',
    status: 'Aberto',
    observacao: ''
  };

  tentou = false;
  tecnicosAtivos: Tecnico[] = [];

  prioridades: { valor: Chamado['prioridade']; icone: string; classe: string }[] = [
    { valor: 'Baixa', icone: 'arrow-down-outline', classe: 'baixa' },
    { valor: 'Média', icone: 'remove-outline', classe: 'media' },
    { valor: 'Alta', icone: 'arrow-up-outline', classe: 'alta' },
    { valor: 'Urgente', icone: 'flame-outline', classe: 'urgente' }
  ];

  constructor(
    private chamadosService: ChamadosService,
    private navCtrl: NavController,
    private toastCtrl: ToastController
  ) { }

  ngOnInit(): void {
    this.carregarTecnicos();
  }

  ionViewWillEnter(): void {
    this.carregarTecnicos();
  }

  private getDataHoje(): string {
    return new Date().toISOString().split('T')[0];
  }

  carregarTecnicos(): void {
    this.tecnicosAtivos = this.chamadosService.getTecnicosAtivos();
  }

  private validar(): boolean {
    return !!(
      this.chamado.solicitante.trim() &&
      this.chamado.titulo.trim() &&
      this.chamado.descricao.trim() &&
      this.chamado.prioridade &&
      this.chamado.tecnico
    );
  }

  async salvarChamado(): Promise<void> {
    this.tentou = true;

    if (!this.validar()) {
      await this.mostrarToast('Preencha todos os campos obrigatórios.', 'warning');
      return;
    }

    this.chamadosService.adicionarChamado(this.chamado);
    await this.mostrarToast('Chamado registrado com sucesso!', 'success');
    this.navCtrl.navigateForward('/lista-chamados');
  }

  irParaTecnicos(): void {
    this.navCtrl.navigateForward('/cadastro-tecnico');
  }

  voltar(): void {
    this.navCtrl.navigateBack('/menu');
  }

  private async mostrarToast(mensagem: string, tipo: 'success' | 'warning' | 'danger'): Promise<void> {
    const toast = await this.toastCtrl.create({
      message: mensagem,
      duration: 2500,
      position: 'top',
      color: tipo === 'success' ? 'success' : tipo === 'warning' ? 'warning' : 'danger',
      icon: tipo === 'success' ? 'checkmark-circle-outline' : 'alert-circle-outline'
    });
    await toast.present();
  }
}
