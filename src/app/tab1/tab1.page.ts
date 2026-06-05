import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { TicketService, Senha } from '../services/ticket.service';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class Tab1Page {
  ultimaSenha: Senha | null = null;

  constructor(
    private ticketService: TicketService,
    private toastCtrl: ToastController
  ) {}

  async emitirSenha(tipo: 'SP' | 'SG' | 'SE') {
    const agora = new Date();
    const hora = agora.getHours();
    if (hora < 7 || hora >= 17) {
      const toast = await this.toastCtrl.create({
        message: 'Atendimento encerrado. Horário: 07h–17h.',
        duration: 3000, color: 'warning'
      });
      await toast.present();
      return;
    }
    this.ultimaSenha = this.ticketService.emitirSenha(tipo);
    const toast = await this.toastCtrl.create({
      message: `Senha emitida: ${this.ultimaSenha.numero}`,
      duration: 2500, color: 'success'
    });
    await toast.present();
  }
}
