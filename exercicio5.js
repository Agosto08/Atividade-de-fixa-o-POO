// Gabriel de Lima Correa
class Aluno {
    constructor(nome, matricula, nota1, nota2, nota3) {
        this.nome = nome;
        this.matricula = matricula;
        this.nota1 = nota1;
        this.nota2 = nota2;
        this.nota3 = nota3;
    }

    calcularMedia() {
        return (this.nota1 + this.nota2 + this.nota3) / 3;
    }

    verificarSituacao() {
        let media = this.calcularMedia();
        if (media >= 7) {
            return "Aprovado";
        } else if (media >= 5 && media <= 6.9) {
            return "Recuperação";
        } else {
            return "Reprovado";
        }
    }

    apresentar() {
        let media = this.calcularMedia().toFixed(1);
        let situacao = this.verificarSituacao();
        console.log(`Nome: ${this.nome} | Matrícula: ${this.matricula} | Média: ${media} | Situação: ${situacao}`);
    }
}

var aluno1 = new Aluno("Gabriel", "RM100", 8, 7, 9); 
var aluno2 = new Aluno("Ana", "RM101", 5, 6, 5);    
var aluno3 = new Aluno("Carlos", "RM102", 3, 4, 4);  
var aluno4 = new Aluno("Mariana", "RM103", 9, 10, 8); 
var aluno5 = new Aluno("Felipe", "RM104", 6, 5, 6);  

var listaAlunos = [aluno1, aluno2, aluno3, aluno4, aluno5];

console.log;
listaAlunos.forEach(aluno => {
    aluno.apresentar();
});