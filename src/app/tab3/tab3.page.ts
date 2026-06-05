import { Component, OnInit } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { TicketService } from '../services/ticket.service';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule, DecimalPipe]
})
export class Tab3Page implements OnInit {
  periodo: 'diario' | 'mensal' = 'diario';
  relatorio = {
    totalEmitidas: 0,
    totalAtendidas: 0,
    porPrioridade: [] as any[],
    senhas: [] as any[]
  };

  constructor(private ticketService: TicketService) {}

  ngOnInit() { this.carregarRelatorio(); }
  ionViewWillEnter() { this.carregarRelatorio(); }

  carregarRelatorio() {
    this.relatorio = this.ticketService.getRelatorio(this.periodo);
  }

  getBadgeColor(tipo: string): string {
    const cores: Record<string, string> = { SP: 'danger', SG: 'primary', SE: 'success' };
    return cores[tipo] || 'medium';
  }
}
