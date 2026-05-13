import { Component } from '@angular/core';
import { NavController, ToastController } from '@ionic/angular';
import { ChamadosService, Tecnico } from '../../services/chamados';

/**
 * CadastroTecnicoPage — Formulário para cadastro de novo técnico.
 */
@Component({
  standalone: false,
  selector: 'app-cadastro-tecnico',
  templateUrl: './cadastro-tecnico.page.html',
  styleUrls: ['./cadastro-tecnico.page.scss'],
})
export class CadastroTecnicoPage {

  tecnico: Omit<Tecnico, 'id'> = {
    nome: '',
    especialidade: '' as any,
    contato: '',
    situacao: 'Ativo'
  };

  tentou = false;

  especialidades: { valor: Tecnico['especialidade']; icone: string }[] = [
    { valor: 'Hardware', icone: 'hardware-chip-outline' },
    { valor: 'Software', icone: 'code-slash-outline' },
    { valor: 'Rede', icone: 'wifi-outline' },
    { valor: 'Impressora', icone: 'print-outline' },
    { valor: 'Sistema interno', icone: 'server-outline' },
    { valor: 'Outros', icone: 'ellipsis-horizontal-circle-outline' }
  ];

  constructor(
    private chamadosService: ChamadosService,
    private navCtrl: NavController,
    private toastCtrl: ToastController
  ) { }

  private validar(): boolean {
    return !!(
      this.tecnico.nome.trim() &&
      this.tecnico.especialidade &&
      this.tecnico.contato.trim()
    );
  }

  async salvarTecnico(): Promise<void> {
    this.tentou = true;

    if (!this.validar()) {
      const toast = await this.toastCtrl.create({
        message: 'Preencha todos os campos obrigatórios.',
        duration: 2500,
        position: 'top',
        color: 'warning',
        icon: 'alert-circle-outline'
      });
      await toast.present();
      return;
    }

    this.chamadosService.adicionarTecnico(this.tecnico);

    const toast = await this.toastCtrl.create({
      message: `Técnico "${this.tecnico.nome}" cadastrado com sucesso!`,
      duration: 2500,
      position: 'top',
      color: 'success',
      icon: 'checkmark-circle-outline'
    });
    await toast.present();

    this.navCtrl.navigateForward('/lista-tecnicos');
  }

  voltar(): void {
    this.navCtrl.navigateBack('/menu');
  }
}
