import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TipoCardapio } from '../../models/item-cardapio.interface';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  cardapios: TipoCardapio[] = [
    {
      id: 'hamburgeria',
      nome: 'Hamburgeria',
      rota: '/hamburgeria',
      logo: 'assets/hamburgeria/Logo-hambúrgueres.jpeg',
      imagem: 'assets/hamburgeria/hambúrgueres-2.jpeg',
      corPrimaria: '#8B0000', // Bordô
      corSecundaria: '#D4A574', // Bege
      corDestaque: '#F0A500', // Mostarda
      items: [],
    },
    {
      id: 'pizzaria',
      nome: 'Pizzaria',
      rota: '/pizzaria',
      logo: 'assets/pizzaria/pizza.jpeg',
      imagem: 'assets/pizzaria/pizza.jpeg',
      corPrimaria: '#DC143C', // Vermelho tomate
      corSecundaria: '#6B8E23', // Verde oliva
      corDestaque: '#F5F5DC', // Off-white
      items: [],
    },
    {
      id: 'japa',
      nome: 'Japa',
      rota: '/japa',
      logo: 'assets/japa/logo-japa.jpeg',
      imagem: 'assets/japa/japa.jpeg',
      corPrimaria: '#000000', // Preto
      corSecundaria: '#FFFFFF', // Branco
      corDestaque: '#DC143C', // Vermelho japonês
      items: [],
    },
  ];
}
