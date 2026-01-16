import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-accordion',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './accordion.component.html',
  styleUrl: './accordion.component.scss'
})
export class AccordionComponent {
  @Input() titulo: string = '';
  @Input() conteudo: string[] = [];
  aberto: boolean = false;

  /**
   * Alterna o estado do acordeon
   */
  toggle(): void {
    this.aberto = !this.aberto;
  }
}
