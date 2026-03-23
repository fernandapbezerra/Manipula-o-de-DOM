//Manipulação de DOM(Document Objet Model): 
//Principais metodos de selecao no DOM:
/*
  getElementById: Serve para selecionar um elemento pelo seu ID.
  quertSelector: Serve para selecionar o primeiro elemento que corresponde a um seletor CSS.
  querySelectorALL: Serve para selecionar TODOS os elementos que correspondem ao seletor.
*/

//Exemplo usando getElementById: O id funciona como se fosse um CPF para uma tag(é único)
//const titulo = document.getElementById("titulo");
//const valor = document.getElementById("titulo").innerText;
//console.log(titulo);
//console.log(valor);

//Exemplo usando querySlector
//const titulo = document.querySelector("#titulo"); //Chamando o id: #nome_id
//const paragrafo = document.querySelector(".paragrafo"); //Chamando classes: .nome_classe
//const tituloH2 = document.querySelector("h2"); //Chamando tags: h2

//console.log(titulo);
//console.log(paragrafo);
//console.log(tituloH2);

/*
//querySelectorALL:Geralmente usamos para listar todos os elementos que correspondem ao seletor que chamamos
const elementos = document.querySelectorAll(".texto");
console.log(elementos);

//Percorrendo a lista:
elementos.forEach((elemento) => {
    console.log(elemento.innerText);
})

//Alterando textos:
const itens = document.querySelectorAll(".texto");
itens.forEach((item) => {
    item.innerText = "Alterado";
})

//innerHTML: Trocamos a tag
itens.forEach((item) => {
    item.innerHTML = "<h2>Item</h2>"
})

itens.forEach((item => {
    item.style.color = "#0000FF"
}))
    */

//EVENTOS COM JS: O que sao eventos?Acoes do usuario
//Evento de click:
//const botao = document.getElementById("btn");
//botao.addEventListener("click", () => {
  //  alert("Você clicou");
//});

/*
//Evento de digitacao: input/keyup
//Exemplo de input:
//Evento input: Dispara sempre que digita em tempo real.
const campo = document.getElementById("campo");
const resultado = document.getElementById("resultado");

campo.addEventListener("input", () => {
    resultado.innerText = campo.value; //resultado recebe o valor digitado em tempo real
})
    */

//evento Keyup: Dispara ao soltar a tecla. 
//const campo = document.getElementById("campo");
//const resultado = document.getElementById("resultado");

//campo.addEventListener("keyup", () => {
  //  resultado.innerText = campo.value;
//})

/*
//evento de mouse: 
//Trocar de cor:
const elemento = document.getElementById("troca-cor");
//mouseover: Quando passar o mouse por cima
elemento.addEventListener("mouseover", () => {
       elemento.style.backgroundColor = "#FF0000";
})

//mouseout: Quando o mouse sai
elemento.addEventListener("mouseout", () => {
    //elemento.style.backgroundColor = "#0000FF";
    elemento.style.backgroundColor = "";
})

//Pegar a posição do mouse:
document.addEventListener("mousemove", (evento) => {
      console.log("Posição X: ", evento.clientX, "Posição Y: ", evento.clientY);
})
      */

/*
//Evento de formulario: Submit
const form = document.getElementById("form");
//Comportamento padrao de um formulario e recarregar a pagina
form.addEventListener("submit", (evento) => {
    evento.preventDefault(); // impede o comportamento padrao 
    const nome = document.getElementById("nome").value;
    console.log("Nome: ", nome);
})
*/
/*
//Criando elementos na pagina:
const novoElemento = document.createElement("p"); //Cria o elemento
novoElemento.innerText = "Elemento novo criado"; //cria um texto no elemento

const form = document.getElementById("form");
form.appendChild(novoElemento); //estamos adicionando um elemento filho (p) dentro do pai (form).

const botao = document.createElement("button");
botao.innerText = "Excluir elemento";
form.appendChild(botao);

botao.addEventListener("click", (e) => {
    e.preventDefault();
    novoElemento.remove();
    //apagando direto do pai
    //form.removeChild(novoElemento);
})
    */

/*
//Adicionando elementos em uma Lista a partir de um input:
const input = document.getElementById("input"); //input
const botao = document.getElementById("add"); //button
const lista = document.getElementById("lista"); //ul

botao.addEventListener("click", () => {
    const valor = input.value; //pega o valor digitado na caixinha
    const li = document.createElement("li");
    li.innerText = valor;
    lista.appendChild(li);
    input.value = "";
})
    */


//Desafio:
let contador = 0;
const elementoNumero = document.getElementById('numero');
const botaoIncrementar = document.getElementById('botao');

botaoIncrementar.addEventListener('click', () => {
    contador++;
    elementoNumero.innerText = contador;
});