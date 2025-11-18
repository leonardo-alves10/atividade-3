import { Component } from '@angular/core';

@Component({
  selector: 'app-cadastro-produto',
  templateUrl: './cadastro-produto.component.html',
  styleUrls: ['./cadastro-produto.component.css']
})
export class CadastroProdutoComponent {

  nome = '';
  preco = 0;

  constructor() {}

  cadastrar() {
    console.log('Produto cadastrado: ', this.nome, this.preco);
  }
}
