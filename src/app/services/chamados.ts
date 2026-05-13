import { Injectable } from '@angular/core';

// ============================================================
// INTERFACES DE DADOS
// ============================================================

/** Representa um chamado técnico */
export interface Chamado {
    id: number;
    solicitante: string;
    setor: string;
    titulo: string;
    descricao: string;
    prioridade: 'Baixa' | 'Média' | 'Alta' | 'Urgente';
    dataAbertura: string;
    tecnico: string;
    status: 'Aberto' | 'Em atendimento' | 'Concluído' | 'Cancelado';
    observacao: string;
}

/** Representa um técnico responsável */
export interface Tecnico {
    id: number;
    nome: string;
    especialidade: 'Hardware' | 'Software' | 'Rede' | 'Impressora' | 'Sistema interno' | 'Outros';
    contato: string;
    situacao: 'Ativo' | 'Inativo';
}

// ============================================================
// SERVICE PRINCIPAL
// ============================================================

/**
 * ChamadosService
 * Serviço central para gerenciamento de chamados e técnicos.
 * Todos os dados são armazenados em arrays em memória.
 */
@Injectable({
    providedIn: 'root'
})
export class ChamadosService {

    // ──────────────────────────────────────────────────────────
    // Arrays de dados
    // ──────────────────────────────────────────────────────────

    /** Array de chamados técnicos */
    chamados: Chamado[] = [];

    /** Array de técnicos */
    tecnicos: Tecnico[] = [];

    /** Controle de IDs auto-incremento */
    private proximoIdChamado = 1;
    private proximoIdTecnico = 1;

    // ──────────────────────────────────────────────────────────
    // Estado de autenticação
    // ──────────────────────────────────────────────────────────

    /** Indica se o usuário está logado */
    private logado = false;

    /** Nome do usuário logado */
    private usuarioLogado = '';

    // Chave para sessionStorage
    private readonly STORAGE_KEY = 'support_auth_user';

    // ──────────────────────────────────────────────────────────
    // Inicialização com dados de demonstração
    // ──────────────────────────────────────────────────────────

    constructor() {
        this.inicializarDadosDemostracao();
        // Recupera sessão anterior se existir
        this.recuperarSessao();
    }

    /**
     * Popula os arrays com dados iniciais para demonstração do app.
     * Inclui técnicos e chamados de exemplo.
     */
    private inicializarDadosDemostracao(): void {

        // Técnicos iniciais
        this.tecnicos = [
            {
                id: this.proximoIdTecnico++,
                nome: 'Carlos Técnico',
                especialidade: 'Hardware',
                contato: 'carlos@suporte.com',
                situacao: 'Ativo'
            },
            {
                id: this.proximoIdTecnico++,
                nome: 'Ana Redes',
                especialidade: 'Rede',
                contato: '(11) 98765-4321',
                situacao: 'Ativo'
            },
            {
                id: this.proximoIdTecnico++,
                nome: 'Roberto Software',
                especialidade: 'Software',
                contato: 'roberto@suporte.com',
                situacao: 'Ativo'
            },
            {
                id: this.proximoIdTecnico++,
                nome: 'Fernanda Sistemas',
                especialidade: 'Sistema interno',
                contato: '(11) 91234-5678',
                situacao: 'Inativo'
            }
        ];

        // Chamados iniciais
        this.chamados = [
            {
                id: this.proximoIdChamado++,
                solicitante: 'João Silva',
                setor: 'Financeiro',
                titulo: 'Computador não liga',
                descricao: 'O computador do setor financeiro não está ligando após queda de energia.',
                prioridade: 'Alta',
                dataAbertura: '2026-04-28',
                tecnico: 'Carlos Técnico',
                status: 'Em atendimento',
                observacao: 'Verificando fonte de alimentação e HD.'
            },
            {
                id: this.proximoIdChamado++,
                solicitante: 'Maria Souza',
                setor: 'RH',
                titulo: 'Internet intermitente',
                descricao: 'A conexão com a internet cai várias vezes ao dia no setor de RH.',
                prioridade: 'Urgente',
                dataAbertura: '2026-04-29',
                tecnico: 'Ana Redes',
                status: 'Aberto',
                observacao: ''
            },
            {
                id: this.proximoIdChamado++,
                solicitante: 'Pedro Alves',
                setor: 'Vendas',
                titulo: 'Sistema de vendas travando',
                descricao: 'O sistema interno de vendas trava com frequência ao emitir notas fiscais.',
                prioridade: 'Alta',
                dataAbertura: '2026-04-30',
                tecnico: 'Fernanda Sistemas',
                status: 'Aberto',
                observacao: ''
            },
            {
                id: this.proximoIdChamado++,
                solicitante: 'Luciana Costa',
                setor: 'TI',
                titulo: 'Atualização de antivírus',
                descricao: 'Necessário atualizar o antivírus em 15 máquinas do departamento.',
                prioridade: 'Baixa',
                dataAbertura: '2026-05-01',
                tecnico: 'Roberto Software',
                status: 'Concluído',
                observacao: 'Antivírus atualizado em todas as máquinas. Reinicializações realizadas.'
            },
            {
                id: this.proximoIdChamado++,
                solicitante: 'Marcos Lima',
                setor: 'Operacional',
                titulo: 'Impressora sem papel',
                descricao: 'Impressora HP do setor operacional apresentando erro de papel.',
                prioridade: 'Média',
                dataAbertura: '2026-05-02',
                tecnico: 'Carlos Técnico',
                status: 'Cancelado',
                observacao: 'Usuário resolveu o problema trocando o rolo de papel.'
            },
            {
                id: this.proximoIdChamado++,
                solicitante: 'Beatriz Rocha',
                setor: 'Jurídico',
                titulo: 'E-mail não sincroniza',
                descricao: 'O Outlook não sincroniza os e-mails há dois dias.',
                prioridade: 'Média',
                dataAbertura: '2026-05-05',
                tecnico: 'Roberto Software',
                status: 'Em atendimento',
                observacao: 'Reconfigurando a conta de e-mail corporativa.'
            }
        ];
    }

    // ══════════════════════════════════════════════════════════
    // MÉTODOS DE AUTENTICAÇÃO
    // ══════════════════════════════════════════════════════════

    /**
     * Recupera a sessão do usuário do sessionStorage.
     */
    private recuperarSessao(): void {
        try {
            const storedUser = sessionStorage.getItem(this.STORAGE_KEY);
            if (storedUser) {
                this.usuarioLogado = storedUser;
                this.logado = true;
            }
        } catch (error) {
            console.warn('Erro ao recuperar sessão:', error);
        }
    }

    /**
     * Realiza o login do usuário.
     * Aceita qualquer combinação de usuário e senha não vazios.
     */
    login(usuario: string, senha: string): boolean {
        if (usuario.trim() && senha.trim()) {
            this.logado = true;
            this.usuarioLogado = usuario.trim();

            // Persiste no sessionStorage
            try {
                sessionStorage.setItem(this.STORAGE_KEY, this.usuarioLogado);
            } catch (error) {
                console.warn('Erro ao salvar sessão:', error);
            }

            return true;
        }
        return false;
    }

    /** Realiza o logout do usuário */
    logout(): void {
        this.logado = false;
        this.usuarioLogado = '';

        // Remove do sessionStorage
        try {
            sessionStorage.removeItem(this.STORAGE_KEY);
        } catch (error) {
            console.warn('Erro ao remover sessão:', error);
        }
    }

    /** Retorna se o usuário está logado */
    isLogado(): boolean {
        return this.logado;
    }

    /** Retorna o nome do usuário logado */
    getUsuarioLogado(): string {
        return this.usuarioLogado;
    }

    // ══════════════════════════════════════════════════════════
    // MÉTODOS DE CHAMADOS (obrigatórios pelo escopo)
    // ══════════════════════════════════════════════════════════

    /**
     * Adiciona um novo chamado ao array.
     * @param chamado Dados do chamado (sem ID)
     */
    adicionarChamado(chamado: Omit<Chamado, 'id'>): void {
        const novoChamado: Chamado = {
            ...chamado,
            id: this.proximoIdChamado++
        };
        this.chamados.push(novoChamado);
    }

    /**
     * Retorna a lista completa de chamados.
     */
    listarChamados(): Chamado[] {
        return this.chamados;
    }

    /**
     * Busca um chamado pelo ID.
     * @param id ID do chamado
     */
    obterChamadoPorId(id: number): Chamado | undefined {
        return this.chamados.find(c => c.id === id);
    }

    /**
     * Remove um chamado do array pelo ID.
     * @param id ID do chamado a excluir
     */
    excluirChamado(id: number): void {
        this.chamados = this.chamados.filter(c => c.id !== id);
    }

    /**
     * Atualiza o status e a observação de um chamado.
     * @param id ID do chamado
     * @param status Novo status
     * @param observacao Observação do atendimento
     */
    atualizarStatus(id: number, status: string, observacao: string): void {
        const chamado = this.chamados.find(c => c.id === id);
        if (chamado) {
            chamado.status = status as Chamado['status'];
            chamado.observacao = observacao;
        }
    }

    // ══════════════════════════════════════════════════════════
    // MÉTODOS DE TÉCNICOS
    // ══════════════════════════════════════════════════════════

    /**
     * Adiciona um novo técnico ao array.
     * @param tecnico Dados do técnico (sem ID)
     */
    adicionarTecnico(tecnico: Omit<Tecnico, 'id'>): void {
        const novoTecnico: Tecnico = {
            ...tecnico,
            id: this.proximoIdTecnico++
        };
        this.tecnicos.push(novoTecnico);
    }

    /**
     * Retorna a lista completa de técnicos.
     */
    listarTecnicos(): Tecnico[] {
        return this.tecnicos;
    }

    /**
     * Retorna apenas os técnicos ativos (para seleção em formulários).
     */
    getTecnicosAtivos(): Tecnico[] {
        return this.tecnicos.filter(t => t.situacao === 'Ativo');
    }

    /**
     * Busca um técnico pelo ID.
     * @param id ID do técnico
     */
    obterTecnicoPorId(id: number): Tecnico | undefined {
        return this.tecnicos.find(t => t.id === id);
    }

    /**
     * Remove um técnico do array pelo ID.
     * @param id ID do técnico a excluir
     */
    excluirTecnico(id: number): void {
        this.tecnicos = this.tecnicos.filter(t => t.id !== id);
    }

    // ══════════════════════════════════════════════════════════
    // MÉTODOS DE RESUMO / ESTATÍSTICAS
    // ══════════════════════════════════════════════════════════

    /**
     * Retorna contagem de chamados agrupados por status.
     */
    getResumoStatus(): { [key: string]: number } {
        const resumo: { [key: string]: number } = {
            'Aberto': 0,
            'Em atendimento': 0,
            'Concluído': 0,
            'Cancelado': 0
        };
        this.chamados.forEach(c => {
            if (resumo[c.status] !== undefined) {
                resumo[c.status]++;
            }
        });
        return resumo;
    }

    /**
     * Retorna contagem de chamados agrupados por prioridade.
     */
    getResumoPrioridade(): { [key: string]: number } {
        const resumo: { [key: string]: number } = {
            'Baixa': 0,
            'Média': 0,
            'Alta': 0,
            'Urgente': 0
        };
        this.chamados.forEach(c => {
            if (resumo[c.prioridade] !== undefined) {
                resumo[c.prioridade]++;
            }
        });
        return resumo;
    }

    /**
     * Retorna o total de chamados.
     */
    getTotalChamados(): number {
        return this.chamados.length;
    }

    /**
     * Retorna o total de técnicos ativos.
     */
    getTotalTecnicosAtivos(): number {
        return this.tecnicos.filter(t => t.situacao === 'Ativo').length;
    }
}
