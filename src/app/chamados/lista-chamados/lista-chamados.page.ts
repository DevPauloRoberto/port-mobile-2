import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { ChamadosService, Chamado } from '../../services/chamados';

/**
 * ListaChamadosPage — Lista todos os chamados com busca e filtros.
 */
@Component({
  standalone: false,
  selector: 'app-lista-chamados',
  templateUrl: './lista-chamados.page.html',
  styleUrls: ['./lista-chamados.page.scss'],
})
export class ListaChamadosPage implements OnInit {

  chamados: Chamado[] = [];
  chamadosFiltrados: Chamado[] = [];
  termoBusca = '';
  filtroAtivo = 'todos';

  filtros = [
    { label: 'Todos', valor: 'todos' },
    { label: 'Aberto', valor: 'Aberto' },
    { label: 'Atendendo', valor: 'Em atendimento' },
    { label: 'Concluído', valor: 'Concluído' },
    { label: 'Cancelado', valor: 'Cancelado' }
  ];

  constructor(
    private chamadosService: ChamadosService,
    private navCtrl: NavController
  ) { }

  ngOnInit(): void {
    this.carregarChamados();
  }

  ionViewWillEnter(): void {
    this.carregarChamados();
  }

  carregarChamados(): void {
    this.chamados = this.chamadosService.listarChamados();
    this.filtrarChamados();
  }

  filtrarChamados(): void {
    let resultado = [...this.chamados];

    if (this.filtroAtivo !== 'todos') {
      resultado = resultado.filter(c => c.status === this.filtroAtivo);
    }

    if (this.termoBusca.trim()) {
      const termo = this.termoBusca.toLowerCase().trim();
      resultado = resultado.filter(c =>
        c.titulo.toLowerCase().includes(termo) ||
        c.solicitante.toLowerCase().includes(termo) ||
        c.setor?.toLowerCase().includes(termo) ||
        c.tecnico?.toLowerCase().includes(termo)
      );
    }

    this.chamadosFiltrados = resultado;
  }

  aplicarFiltro(status: string): void {
    this.filtroAtivo = status;
    this.filtrarChamados();
  }

  limparBusca(): void {
    this.termoBusca = '';
    this.filtrarChamados();
  }

  verDetalhes(id: number): void {
    this.navCtrl.navigateForward(['/detalhe-chamado', id]);
  }

  irParaCadastro(): void {
    this.navCtrl.navigateForward('/cadastro-chamado');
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
