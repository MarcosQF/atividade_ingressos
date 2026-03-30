import { Component, computed, signal } from '@angular/core';
import { TicketItemComponent } from '../ticket-item-component/ticket-item-component';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-checkout-component',
  imports: [TicketItemComponent, CurrencyPipe],
  templateUrl: './checkout-component.html',
  styleUrl: './checkout-component.css',
})
export class CheckoutComponent {
  qtd = signal(1);
  mensagemStatus = signal('Aguardando finalização...');
  total = computed(() => this.qtd() * 150);

  tratarCancelamento(): void {
    this.mensagemStatus.set('O usuário solicitou o cancelamento da compra!')
  }

}
