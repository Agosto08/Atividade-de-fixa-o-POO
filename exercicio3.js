// Gabriel de Lima Correa
class Veiculo {
    constructor(marca, modelo, ano) {
        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
        this.velocidade = 0; 
    }

    acelerar() {
        this.velocidade += 10;
    }

    frear() {
        this.velocidade -= 10;
        if (this.velocidade < 0) {
            this.velocidade = 0;
        }
    }

    mostrarDados() {
        console.log(`Veículo: ${this.marca} ${this.modelo} (${this.ano}) | Velocidade atual: ${this.velocidade} km/h`);
    }

    alterarVelocidade(valor) {
        this.velocidade = valor;
        if (this.velocidade < 0) {
            this.velocidade = 0;
        }
    }
}

var carro1 = new Veiculo("Toyota", "Corolla", 2022);
var carro2 = new Veiculo("Honda", "Civic", 2021);
var carro3 = new Veiculo("Chevrolet", "Onix", 2023);

console.log;
carro1.mostrarDados();

console.log;
carro1.acelerar();
carro1.acelerar();
carro1.acelerar(); 
carro1.frear();    
carro1.mostrarDados(); 

console.log;
carro1.alterarVelocidade(100);
carro1.mostrarDados();
carro1.alterarVelocidade(-50); 
carro1.mostrarDados(); // 