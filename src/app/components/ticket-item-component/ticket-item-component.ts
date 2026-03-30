import { Component, model, output } from '@angular/core';

@Component({
  selector: 'app-ticket-item-component',
  imports: [],
  templateUrl: './ticket-item-component.html',
  styleUrl: './ticket-item-component.css',
})
export class TicketItemComponent {

  onCancelado = output<boolean>();
  quantIngressos = model<number>(1);


  increment() {
    this.quantIngressos.update((value) => value + 1);
  }

  decrement() {
    this.quantIngressos.update((value) => Math.max(value - 1, 0));
  }

  cancelar() {
    this.onCancelado.emit(true);
  }

  aplicarCupom(event: Event, valor: string): void {
    event.preventDefault();
    if (valor.trim()) {
      alert(`Buscando cupom: [${valor.toUpperCase()}]`);
    } else {
      alert("Por favor, digite um cupom válido.");
    }
  }
}
