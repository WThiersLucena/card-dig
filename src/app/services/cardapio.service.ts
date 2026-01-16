import { Injectable } from '@angular/core';
import { ItemCardapio } from '../models/item-cardapio.interface';

@Injectable({
  providedIn: 'root'
})
export class CardapioService {
  
  /**
   * Retorna os itens do cardápio de hamburgeria
   */
  getItensHamburgeria(): ItemCardapio[] {
    return [
      {
        id: '1',
        nome: 'Classic Burger',
        descricao: 'Hambúrguer artesanal com queijo, alface, tomate e molho especial',
        preco: 19.90,
        imagem: 'assets/hamburgeria/hambúrgueres.jpeg',
        ingredientes: ['Pão brioche', 'Carne bovina 180g', 'Queijo cheddar', 'Alface', 'Tomate', 'Cebola roxa', 'Molho especial']
      },
      {
        id: '2',
        nome: 'Spicy Burger',
        descricao: 'Hambúrguer picante com jalapeños e molho apimentado',
        preco: 24.90,
        imagem: 'assets/hamburgeria/hambúrgueres-2.jpeg',
        ingredientes: ['Pão brioche', 'Carne bovina 180g', 'Queijo cheddar', 'Jalapeños', 'Cebola caramelizada', 'Molho picante']
      },
      {
        id: '3',
        nome: 'Chicken Burger',
        descricao: 'Hambúrguer de frango grelhado com maionese temperada',
        preco: 22.00,
        imagem: 'assets/hamburgeria/hambúrgueres-3.jpeg',
        ingredientes: ['Pão brioche', 'Frango grelhado 180g', 'Queijo mussarela', 'Alface', 'Tomate', 'Maionese temperada']
      },
      {
        id: '4',
        nome: 'Vegan Delight',
        descricao: 'Hambúrguer vegano com hambúrguer de grão-de-bico',
        preco: 23.00,
        imagem: 'assets/hamburgeria/hambúrgueres.jpeg',
        ingredientes: ['Pão vegano', 'Hambúrguer de grão-de-bico', 'Alface', 'Tomate', 'Cebola', 'Molho vegano']
      },
      {
        id: '5',
        nome: 'Hawaiian Burger',
        descricao: 'Hambúrguer com abacaxi grelhado e bacon crocante',
        preco: 25.00,
        imagem: 'assets/hamburgeria/hambúrgueres-2.jpeg',
        ingredientes: ['Pão brioche', 'Carne bovina 180g', 'Abacaxi grelhado', 'Bacon', 'Queijo cheddar', 'Molho especial']
      }
    ];
  }

  /**
   * Retorna os itens do cardápio de pizzaria
   */
  getItensPizzaria(): ItemCardapio[] {
    return [
      {
        id: '1',
        nome: 'Margherita',
        descricao: 'Mussarela, tomate, manjericão e parmesão',
        preco: 38.00,
        imagem: 'assets/pizzaria/pizza.jpeg',
        ingredientes: ['Massa tradicional', 'Mussarela', 'Tomate', 'Manjericão', 'Parmesão']
      },
      {
        id: '2',
        nome: 'Calabresa',
        descricao: 'Calabresa fatiada com cebola',
        preco: 35.00,
        imagem: 'assets/pizzaria/pizza-2.jpeg',
        ingredientes: ['Massa tradicional', 'Calabresa', 'Cebola', 'Mussarela']
      },
      {
        id: '3',
        nome: 'Frango com Catupiry',
        descricao: 'Frango desfiado com catupiry cremoso',
        preco: 38.00,
        imagem: 'assets/pizzaria/pizza-3.jpeg',
        ingredientes: ['Massa tradicional', 'Frango desfiado', 'Catupiry', 'Mussarela']
      },
      {
        id: '4',
        nome: 'Portuguesa',
        descricao: 'Presunto, ovos, cebola, azeitona e mussarela',
        preco: 42.00,
        imagem: 'assets/pizzaria/pizza.jpeg',
        ingredientes: ['Massa tradicional', 'Presunto', 'Ovos', 'Cebola', 'Azeitona', 'Mussarela']
      },
      {
        id: '5',
        nome: 'Quatro Queijos',
        descricao: 'Mussarela, gorgonzola, parmesão e provolone',
        preco: 45.00,
        imagem: 'assets/pizzaria/pizza-2.jpeg',
        ingredientes: ['Massa tradicional', 'Mussarela', 'Gorgonzola', 'Parmesão', 'Provolone']
      },
      {
        id: '6',
        nome: 'Pepperoni',
        descricao: 'Pepperoni com mussarela e orégano',
        preco: 44.00,
        imagem: 'assets/pizzaria/pizza-3.jpeg',
        ingredientes: ['Massa tradicional', 'Pepperoni', 'Mussarela', 'Orégano']
      }
    ];
  }

  /**
   * Retorna os itens do cardápio japonês
   */
  getItensJapa(): ItemCardapio[] {
    return [
      {
        id: '1',
        nome: 'Salmão com Pepino',
        descricao: 'Sashimi de salmão fresco com pepino',
        preco: 35.00,
        imagem: 'assets/japa/japa.jpeg',
        ingredientes: ['Salmão fresco', 'Pepino', 'Shoyu', 'Wasabi', 'Gengibre']
      },
      {
        id: '2',
        nome: 'Uramaki de Manga',
        descricao: 'Uramaki com manga, salmão e cream cheese',
        preco: 32.00,
        imagem: 'assets/japa/japa-2.jpeg',
        ingredientes: ['Arroz', 'Alga nori', 'Salmão', 'Manga', 'Cream cheese', 'Gergelim']
      },
      {
        id: '3',
        nome: 'Temaki de Atum',
        descricao: 'Cone de alga com atum, arroz e vegetais',
        preco: 28.00,
        imagem: 'assets/japa/japa3.jpeg',
        ingredientes: ['Alga nori', 'Arroz', 'Atum', 'Alface', 'Cenoura', 'Shoyu']
      },
      {
        id: '4',
        nome: 'Hot Roll',
        descricao: 'Rolinho empanado e frito com salmão e cream cheese',
        preco: 38.00,
        imagem: 'assets/japa/japa.jpeg',
        ingredientes: ['Arroz', 'Alga nori', 'Salmão', 'Cream cheese', 'Farinha panko', 'Molho tarê']
      },
      {
        id: '5',
        nome: 'Sashimi Misto',
        descricao: 'Seleção de sashimis variados',
        preco: 45.00,
        imagem: 'assets/japa/japa-2.jpeg',
        ingredientes: ['Salmão', 'Atum', 'Peixe branco', 'Shoyu', 'Wasabi', 'Gengibre']
      },
      {
        id: '6',
        nome: 'California Roll',
        descricao: 'Rolinho com kani, pepino e abacate',
        preco: 30.00,
        imagem: 'assets/japa/japa3.jpeg',
        ingredientes: ['Arroz', 'Alga nori', 'Kani', 'Pepino', 'Abacate', 'Gergelim']
      }
    ];
  }
}
