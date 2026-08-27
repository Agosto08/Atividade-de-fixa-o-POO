// Gabriel de Lima Correa
class Funcionario {
    constructor(nome, cargo, salario) {
        this.nome = nome;
        this.cargo = cargo;
        this.salario = salario;
    }

    apresentar() {
        console.log(`Olá, meu nome é ${this.nome}, meu cargo é ${this.cargo} e meu salário é R$ ${this.salario}.`);
    }

    aumentarSalario(percentual) {
        this.salario += this.salario * (percentual / 100);
    }
}

var funcionario1 = new Funcionario("Gabriel", "Desenvolvedor", 3500);
var funcionario2 = new Funcionario("Ana", "Designer", 4000);
var funcionario3 = new Funcionario("Carlos", "Gerente", 6000);

funcionario1.apresentar();
funcionario2.apresentar();
funcionario3.apresentar();

console.log;
funcionario1.aumentarSalario(10); 
funcionario1.apresentar();