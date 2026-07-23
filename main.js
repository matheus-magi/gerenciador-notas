let notas = []
const listaNotas = document.getElementById("listaNotas")
const buttonAdd = document.getElementById("buttonAdd")
const notaInput = document.getElementById("notaInput")

recuperarStorage()
atualizarLista()

function addNota(){
    if(notaInput.value === ""){
        return
    }

    for(const nota of notas){
        if(nota.titulo === notaInput.value){
            alert("Erro: o título deve ser único")
            return
        }
    }
    const objetoNota = {
        titulo : notaInput.value
    }
    notas.push(objetoNota)
    notaInput.value = ""
}

function removerNota(indice){
    notas.splice(indice,1)
}

function criarElementoNota(nota, indice){
    const li = document.createElement("li")
    li.innerText = nota.titulo
    li.classList.add("li-nota")

    const buttonDel = document.createElement("button")
    buttonDel.innerText = "Deletar"
    buttonDel.addEventListener("click", () => {
        removerNota(indice)
        salvarStorage()
        atualizarLista()

    })

    li.appendChild(buttonDel)
    listaNotas.appendChild(li)

}

function salvarStorage(){
    localStorage.setItem("notas", JSON.stringify(notas))
}

function recuperarStorage(){
    const notasRecuperadas = JSON.parse(localStorage.getItem("notas"))

    if(notasRecuperadas){
        notas = notasRecuperadas
    } 
}

function atualizarLista(){

    listaNotas.innerHTML = ""

    notas.forEach( (nota, indice) => {
        criarElementoNota(nota, indice)
    })

}

buttonAdd.addEventListener("click", (evento) => {

    evento.preventDefault()

    addNota()
    salvarStorage()
    atualizarLista()
    

})