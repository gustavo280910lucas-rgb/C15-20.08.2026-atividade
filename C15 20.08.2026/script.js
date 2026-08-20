// 1.
let temperatura = 35;

let descricao = temperatura > 30 ? 'Quente' : 'Agradável';

document.getElementById("resultado1").innerHTML =
    "Temperatura: " + descricao;


// 2.
let numero = 10;

let tipo = numero % 2 === 0 ? 'par' : 'ímpar';

document.getElementById("resultado2").innerHTML =
    "O número é " + tipo;


// 3.
let hora = 10;

let saudacao = hora < 12 ? 'Bom dia' : 'Boa tarde/noite';

document.getElementById("resultado3").innerHTML =
    saudacao;