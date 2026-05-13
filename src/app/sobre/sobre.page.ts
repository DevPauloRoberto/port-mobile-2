import { Component } from '@angular/core';
import { NavController } from '@ionic/angular';

/**
 * SobrePage — Tela informativa sobre o aplicativo.
 */
@Component({
  standalone: false,
  selector: 'app-sobre',
  templateUrl: './sobre.page.html',
  styleUrls: ['./sobre.page.scss'],
})
export class SobrePage {

  funcionalidades = [
    'Login com validação de campos obrigatórios',
    'Menu principal com acesso a todas as telas',
    'Cadastro de chamados técnicos com formulário completo',
    'Listagem de chamados com busca e filtros por status',
    'Visualização detalhada de chamados',
    'Atualização de status com observação de atendimento',
    'Exclusão de chamados com confirmação',
    'Cadastro de técnicos responsáveis',
    'Listagem de técnicos com exclusão',
    'Dashboard de resumo com estatísticas por status e prioridade',
    'Dados compartilhados via Angular Service',
    'Dados iniciais de demonstração pré-carregados',
    'Design dark/tecnológico com glassmorphism',
    'Animações de entrada e micro-interações',
    'Navegação completa entre telas via Ionic NavController'
  ];

  constructor(private navCtrl: NavController) {}

  voltar(): void {
    this.navCtrl.navigateBack('/menu');
  }
}
