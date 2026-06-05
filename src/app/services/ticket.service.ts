import { Injectable } from '@angular/core';

export interface Senha {
  numero: string;
  tipo: 'SP' | 'SG' | 'SE';
  dataEmissao: Date;
  dataAtendimento?: Date;
  guiche?: number;
  descartada: boolean;
}

interface RelatorioPrioridade {
  tipo: string;
  emitidas: number;
  atendidas: number;
  tmMedio: number;
}

interface Relatorio {
  totalEmitidas: number;
  totalAtendidas: number;
  porPrioridade: RelatorioPrioridade[];
  senhas: Senha[];
}

@Injectable({ providedIn: 'root' })
export class TicketService {

  private senhas: Senha[] = [];
  private sequencias: Record<string, number> = { SP: 0, SG: 0, SE: 0 };
  private totalGuiches = 3;
  private ultimoTipoChamado: string = '';

  /** Gera número no formato YYMMDD-PPSQ */
  private gerarNumero(tipo: string): string {
    const d = new Date();
    const yy = String(d.getFullYear()).slice(-2);
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    this.sequencias[tipo] = (this.sequencias[tipo] || 0) + 1;
    const sq = String(this.sequencias[tipo]).padStart(3, '0');
    return `${yy}${mm}${dd}-${tipo}${sq}`;
  }

  emitirSenha(tipo: 'SP' | 'SG' | 'SE'): Senha {
    // 5% das senhas são descartadas (responsabilidade do AC)
    const descartada = Math.random() < 0.05;
    const senha: Senha = {
      numero: this.gerarNumero(tipo),
      tipo,
      dataEmissao: new Date(),
      descartada
    };
    this.senhas.push(senha);
    return senha;
  }

  /** Ordem de chamada: SP → SE|SG → SP → SE|SG */
  chamarProxima(): Senha | null {
    const fila = this.senhas.filter(
      s => !s.descartada && !s.dataAtendimento
    );
    if (!fila.length) return null;

    let proxima: Senha | undefined;

    if (this.ultimoTipoChamado !== 'SP') {
      proxima = fila.find(s => s.tipo === 'SP');
    }
    if (!proxima) {
      proxima = fila.find(s => s.tipo === 'SE')
             || fila.find(s => s.tipo === 'SG');
    }
    if (!proxima) proxima = fila[0];

    proxima.dataAtendimento = new Date();
    proxima.guiche = Math.floor(Math.random() * this.totalGuiches) + 1;
    this.ultimoTipoChamado = proxima.tipo;
    return proxima;
  }

  getUltimas5(): Senha[] {
    return this.senhas
      .filter(s => !!s.dataAtendimento)
      .slice(-5)
      .reverse();
  }

  getFilas(): { tipo: string; quantidade: number }[] {
    return ['SP', 'SE', 'SG'].map(tipo => ({
      tipo,
      quantidade: this.senhas.filter(
        s => s.tipo === tipo && !s.descartada && !s.dataAtendimento
      ).length
    }));
  }

  getRelatorio(periodo: 'diario' | 'mensal'): Relatorio {
    const agora = new Date();

    const filtradas = this.senhas.filter(s => {
      if (periodo === 'diario') {
        return s.dataEmissao.toDateString() === agora.toDateString();
      }
      return s.dataEmissao.getMonth() === agora.getMonth()
          && s.dataEmissao.getFullYear() === agora.getFullYear();
    });

    const tmPorTipo: Record<string, number> = {
      SP: 15, SG: 5, SE: 0.5
    };

    const porPrioridade: RelatorioPrioridade[] = ['SP', 'SE', 'SG'].map(tipo => {
      const deste = filtradas.filter(s => s.tipo === tipo);
      const atendidas = deste.filter(s => !!s.dataAtendimento);
      return {
        tipo,
        emitidas: deste.length,
        atendidas: atendidas.length,
        tmMedio: tmPorTipo[tipo] || 0
      };
    });

    return {
      totalEmitidas: filtradas.length,
      totalAtendidas: filtradas.filter(s => !!s.dataAtendimento).length,
      porPrioridade,
      senhas: filtradas
    };
  }

  /** Reseta sequências diárias (chamar no início do expediente) */
  resetarDia(): void {
    this.sequencias = { SP: 0, SG: 0, SE: 0 };
    this.ultimoTipoChamado = '';
    // descarta senhas do dia anterior que não foram atendidas
    this.senhas = this.senhas.filter(s => !!s.dataAtendimento);
  }
}