import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccordionComponent } from '../../components/accordion/accordion.component';
import { QrCodeComponent } from '../../components/qr-code/qr-code.component';
import { CardapioService } from '../../services/cardapio.service';
import { ItemCardapio } from '../../models/item-cardapio.interface';

@Component({
  selector: 'app-hamburgeria',
  standalone: true,
  imports: [CommonModule, AccordionComponent, QrCodeComponent],
  templateUrl: './hamburgeria.component.html',
  styleUrl: './hamburgeria.component.scss'
})
export class HamburgeriaComponent implements OnInit {
  itens: ItemCardapio[] = [];
  fotoExpandida: string | null = null;
  detalhesAberto: string | null = null;

  constructor(private cardapioService: CardapioService) {}

  ngOnInit(): void {
    this.itens = this.cardapioService.getItensHamburgeria();
  }

  /**
   * Alterna a expansão da foto
   */
  toggleFoto(itemId: string): void {
    this.fotoExpandida = this.fotoExpandida === itemId ? null : itemId;
  }

  /**
   * Abre/fecha os detalhes (ingredientes)
   */
  toggleDetalhes(itemId: string): void {
    this.detalhesAberto = this.detalhesAberto === itemId ? null : itemId;
  }

  /**
   * Verifica se a foto está expandida
   */
  isFotoExpandida(itemId: string): boolean {
    return this.fotoExpandida === itemId;
  }

  /**
   * Verifica se os detalhes estão abertos
   */
  isDetalhesAberto(itemId: string): boolean {
    return this.detalhesAberto === itemId;
  }
}
