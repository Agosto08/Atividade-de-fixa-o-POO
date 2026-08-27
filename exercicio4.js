// Gabriel de Lima Correa
class Produto {
    constructor(nome, preco, quantidade) {
        this.nome = nome;
        this.preco = preco;
        this.quantidade = quantidade;
    }

    mostrarProduto() {
        console.log(`Produto: ${this.nome} | Preço Un.: R$ ${this.preco.toFixed(2)} | Qtd: ${this.quantidade}`);
    }
}

class Carrinho {
    constructor() {
        this.produtos = [];
    }

    adicionarProduto(produto) {
        this.produtos.push(produto);
    }

    calcularTotal() {
        let total = 0;
        this.produtos.forEach(prod => {
            total += (prod.preco * prod.quantidade);
        });
        return total;
    }

    removerProduto(nome) {
        this.produtos = this.produtos.filter(prod => prod.nome !== nome);
        console.log(` O produto '${nome}' foi removido do carrinho.`);
    }
}

var prod1 = new Produto("Mouse Gamer", 150.00, 2); 
var prod2 = new Produto("Teclado Mecânico", 300.00, 1);
var prod3 = new Produto("Headset", 250.00, 1);

var carrinho = new Carrinho();

carrinho.adicionarProduto(prod1);
carrinho.adicionarProduto(prod2);
carrinho.adicionarProduto(prod3);

console.log;
carrinho.produtos.forEach(prod => prod.mostrarProduto());

console.log(`\nValor Total da Compra: R$ ${carrinho.calcularTotal().toFixed(2)}`);

console.log;
carrinho.removerProduto("Mouse Gamer");
console.log(`Novo Valor Total da Compra: R$ ${carrinho.calcularTotal().toFixed(2)}`);