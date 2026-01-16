import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import QRCode from 'qrcode';

@Component({
  selector: 'app-qr-code',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './qr-code.component.html',
  styleUrl: './qr-code.component.scss'
})
export class QrCodeComponent implements OnInit, OnDestroy {
  @Input() url: string = '';
  qrCodeDataUrl: string = '';
  erro: boolean = false;

  async ngOnInit(): Promise<void> {
    await this.gerarQRCode();
  }

  ngOnDestroy(): void {
    // Limpeza se necessário
  }

  /**
   * Gera o QR Code a partir da URL fornecida
   */
  private async gerarQRCode(): Promise<void> {
    try {
      if (!this.url) {
        // Se não houver URL, usa a URL atual
        this.url = window.location.href;
      }

      // Garante que a URL é absoluta
      if (!this.url.startsWith('http')) {
        const baseUrl = window.location.origin;
        this.url = `${baseUrl}${this.url.startsWith('/') ? this.url : '/' + this.url}`;
      }

      this.qrCodeDataUrl = await QRCode.toDataURL(this.url, {
        width: 200,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        }
      });
      this.erro = false;
    } catch (error) {
      console.error('Erro ao gerar QR Code:', error);
      this.erro = true;
    }
  }
}
