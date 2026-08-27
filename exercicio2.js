// Gabriel de Lima Correa
class Livro {
    constructor(titulo, autor, ano) {
        this.titulo = titulo;
        this.autor = autor;
        this.ano = ano;
        this.disponivel = true;
    }

    apresentar() {
        let status = this.disponivel ? "Disponível" : "Emprestado";
        console.log(`Livro: ${this.titulo} | Autor: ${this.autor} | Ano: ${this.ano} | Status: ${status}`);
    }

    emprestar() {
        if (this.disponivel) {
            this.disponivel = false;
            console.log(`>> Sucesso: O livro "${this.titulo}" foi emprestado.`);
        } else {
            console.log(`>> Aviso: O livro "${this.titulo}" já está emprestado!`);
        }
    }

    devolver() {
        this.disponivel = true;
        console.log(`>> Sucesso: O livro "${this.titulo}" foi devolvido e está disponível.`);
    }
}

var livro1 = new Livro("O Hobbit", "J.R.R. Tolkien", 1937);
var livro2 = new Livro("1984", "George Orwell", 1949);
var livro3 = new Livro("Dom Casmurro", "Machado de Assis", 1899);

var biblioteca = [livro1, livro2, livro3];
console.log;
biblioteca.forEach(livro => livro.apresentar());

console.log;
livro1.emprestar();
livro1.emprestar(); 
livro1.devolver();
livro1.emprestar(); 