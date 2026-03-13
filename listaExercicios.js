// Exercicio 1

const numeros = [1, 2, 3];
const numeros2 = [...numeros];

console.log(numeros2);

console.log("---------------------------");

// Exercicio 2

const frutas = ["Maça", "Banana"];
frutas.push("Laranja");
console.log(frutas);

console.log("---------------------------");

// Exercicio 3

const cores = ["Azul", "Verde"];
cores.unshift("Vermelhos");
console.log(cores);

console.log("---------------------------");

// Exercicios 4

const frontend = ["HTML", "CSS"]
const backend = ["Node", "SQL"]

const programação = [...frontend, ...backend];

console.log(programação);

console.log("---------------------------");

// Exercicios 5

const alunos = ["Ana", "Carlos", "Marina"];
alunos.push("João");

console.log(alunos);

console.log("---------------------------");

// Exercicio 6

const tarefas = ["Estudar", "Treinar"];
const novasTarefas = [...tarefas, "Ler livro"];

console.log(novasTarefas);

console.log("---------------------------");

// Exercicio 7

const aluno = {
 nome: "Lucas",
 idade: 17
}

const alunoAtualizado = { ...aluno, curso: "Desenvolvimento de Sistemas" };

console.log(alunoAtualizado);

console.log("---------------------------");

// Exercicios 8

const produto = {
 nome: "Notebook",
 preco: 3000
};

const novoProduto = { ...produto, preco: 3500 };

console.log(novoProduto);

console.log("---------------------------");

// Exercicios 9

const afazeres = [];

tarefas.push("Estudar JS", "Fazer exercício", "Dormir cedo");

console.log(tarefas)

console.log("---------------------------");

//  Exercicio 10

const compras = ["Arroz", "Feijão"];

compras.push("Macarrão", "Leite", "Ovos");

console.log(compras);

("---------------------------")

// Desafio Final

let afazer = ["Estudar", "Treinar"]

afazer.push("Programar", "Assistir aula");

console.log(afazer);