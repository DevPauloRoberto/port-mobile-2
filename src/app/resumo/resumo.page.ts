import { Component } from '@angular/core';
import { NavController } from '@ionic/angular';
import { ChamadosService } from '../services/chamados';

/**
 * ResumoPage — Exibe estatísticas calculadas dos chamados.
 */
@Component({
  standalone: false,
  selector: 'app-resumo',
  templateUrl: './resumo.page.html',
  styleUrls: ['./resumo.page.scss'],
})
export class ResumoPage {

  totalChamados = 0;
  tecnicosAtivos = 0;
  resumoStatus: { [key: string]: number } = {};
  resumoPrioridade: { [key: string]: number } = {};

  constructor(
    private chamadosService: ChamadosService,
    private navCtrl: NavController
  ) {}

  ionViewWillEnter(): void {
    this.carregarResumo();
  }

  carregarResumo(): void {
    this.totalChamados = this.chamadosService.getTotalChamados();
    this.tecnicosAtivos = this.chamadosService.getTotalTecnicosAtivos();
    this.resumoStatus = this.chamadosService.getResumoStatus();
    this.resumoPrioridade = this.chamadosService.getResumoPrioridade();
  }

  getPercentual(valor: number): number {
    if (!this.totalChamados || !valor) return 0;
    return Math.round((valor / this.totalChamados) * 100);
  }

  irPara(rota: string): void {
    this.navCtrl.navigateForward(rota);
  }
}
