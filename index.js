
const prompt = require("prompt-sync")()

let tarefas = []

function cadastrar() {
    let nome = prompt("Qual tarefa deseja cadastrar? ")

    let tarefa = {
        nome: nome,
        concluida: false
    }

    tarefas.push(tarefa)

    console.log("Tarefa cadastrada!")
}

function listar() {
    if (tarefas.length == 0) {
        console.log("Você ainda não tem tarefas.")
    } else {
        for (let i = 0; i < tarefas.length; i++) {
            console.log(i + " - " + tarefas[i].nome)
        }
    }
}

function concluir() {
    listar()

    let numero = Number(prompt("Qual tarefa deseja concluir? "))

    if (numero >= 0 && numero < tarefas.length) {
        tarefas[numero].concluida = true
        console.log("Tarefa concluída!")
    } else {
        console.log("Tarefa não encontrada.")
    }
}

function excluir() {
    listar()

    let numero = Number(prompt("Qual tarefa deseja excluir? "))

    if (numero >= 0 && numero < tarefas.length) {
        tarefas.splice(numero, 1)
        console.log("Tarefa excluída!")
    } else {
        console.log("Tarefa não encontrada.")
    }
}

let opcao = 0

while (opcao != 5) {
    console.log("\n===== MINHAS TAREFAS =====")
    console.log("1 - Cadastrar tarefa")
    console.log("2 - Ver tarefas")
    console.log("3 - Concluir tarefa")
    console.log("4 - Excluir tarefa")
    console.log("5 - Sair")

    opcao = Number(prompt("Escolha uma opção: "))

    switch (opcao) {
        case 1:
            cadastrar()
            break

        case 2:
            listar()
            break

        case 3:
            concluir()
            break

        case 4:
            excluir()
            break

        case 5:
            console.log("Até logo!")
            break

        default:
            console.log("Opção inválida!")
    }
}
