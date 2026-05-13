import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular';
import { ChamadosService, Tecnico } from '../../services/chamados';

/**
 * ListaTecnicosPage — Lista todos os técnicos cadastrados com opção de exclusão.
 */
@Component({
  standalone: false,
  selector: 'app-lista-tecnicos',
  templateUrl: './lista-tecnicos.page.html',
  styleUrls: ['./lista-tecnicos.page.scss'],
})
export class ListaTecnicosPage implements OnInit {

  tecnicos: Tecnico[] = [];
  tecnicosFiltrados: Tecnico[] = [];
  filtroAtivo = 'todos';

  filtros = [
    { label: 'Todos', valor: 'todos' },
    { label: 'Ativos', valor: 'Ativo' },
    { label: 'Inativos', valor: 'Inativo' }
  ];

  get totalAtivos(): number {
    return this.tecnicos.filter(t => t.situacao === 'Ativo').length;
  }

  get totalInativos(): number {
    return this.tecnicos.filter(t => t.situacao === 'Inativo').length;
  }

  constructor(
    private chamadosService: ChamadosService,
    private router: Router,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController
  ) { }

  ngOnInit(): void {
    this.carregarTecnicos();
  }

  ionViewWillEnter(): void {
    this.carregarTecnicos();
  }

  carregarTecnicos(): void {
    this.tecnicos = this.chamadosService.listarTecnicos();
    this.aplicarFiltro(this.filtroAtivo);
  }

  aplicarFiltro(situacao: string): void {
    this.filtroAtivo = situacao;
    if (situacao === 'todos') {
      this.tecnicosFiltrados = [...this.tecnicos];
    } else {
      this.tecnicosFiltrados = this.tecnicos.filter(t => t.situacao === situacao);
    }
  }

  irParaCadastro(): void {
    this.router.navigate(['/cadastro-tecnico']);
  }

  async confirmarExclusao(tecnico: Tecnico): Promise<void> {
    const alert = await this.alertCtrl.create({
      header: 'Excluir Técnico',
      message: `Deseja excluir o técnico "${tecnico.nome}"? Esta ação não pode ser desfeita.`,
      cssClass: 'custom-alert',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Excluir',
          cssClass: 'alert-btn-danger',
          handler: () => this.excluirTecnico(tecnico)
        }
      ]
    });
    await alert.present();
  }

  private async excluirTecnico(tecnico: Tecnico): Promise<void> {
    this.chamadosService.excluirTecnico(tecnico.id);

    const toast = await this.toastCtrl.create({
      message: `Técnico "${tecnico.nome}" excluído.`,
      duration: 2000,
      position: 'top',
      color: 'danger',
      icon: 'trash-outline'
    });
    await toast.present();

    this.carregarTecnicos();
  }

  /**
   * Retorna ícone correspondente à especialidade.
   */
  getEspecialidadeIcone(especialidade: string): string {
    const mapa: { [key: string]: string } = {
      'Hardware': 'hardware-chip-outline',
      'Software': 'code-slash-outline',
      'Rede': 'wifi-outline',
      'Impressora': 'print-outline',
      'Sistema interno': 'server-outline',
      'Outros': 'ellipsis-horizontal-circle-outline'
    };
    return mapa[especialidade] || 'construct-outline';
  }
}
