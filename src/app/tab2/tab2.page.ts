import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { TicketService, Senha } from '../services/ticket.service';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class Tab2Page implements OnInit {
  senhaAtual: Senha | null = null;
  ultimas5: Senha[] = [];
  filas: { tipo: string; quantidade: number }[] = [];

  constructor(private ticketService: TicketService) {}

  ngOnInit() { this.atualizar(); }
  ionViewWillEnter() { this.atualizar(); }

  atualizar() {
    this.ultimas5 = this.ticketService.getUltimas5();
    this.filas = this.ticketService.getFilas();
  }

  chamarProxima() {
    this.senhaAtual = this.ticketService.chamarProxima();
    this.atualizar();
  }

  getBadgeColor(tipo: string): string {
    const cores: Record<string, string> = { SP: 'danger', SG: 'primary', SE: 'success' };
    return cores[tipo] || 'medium';
  }
}
