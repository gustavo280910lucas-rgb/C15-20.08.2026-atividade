//O progeto: calculadora de IMC

/* Classificação
abaixo de 18,5 - Abaixo do peso
18,5 a 24,9 - peso normal
25 a 29,9 - sobrepeso
30 e 34,9 - Obesidade grau I
35 a 39,9 Obesidade grau II
40 ou mais - Obesidade grau III */

let nome  = prompt('Qual é o seu nome?');
let nesoStr = prompt('Olá, ${nome}! Qual é o seu peso em kg?\n(use virgula ou ponto - ex: 75,5 ou75.5');
let altStr = prompt('Qual é a sua altra em metros?\n(ex:1,75 ou 1.75)');

let peso = Number(pesoStr.replace(',','.'));
let alt = Number(altStr.replace(',','.'));

console.log('Nome:', nome)
console.log('peso', peso, typeof peso);
console.log('Altura', alt, typeof alt);

let imc = peso / (alt * alt);
let imcFormato = imc.toFixed(1);

if(imc < 18,5){
 console.log("Abaixo do peso")
} else if (imc < 25) {
    console.log("Peso Normal")
} else {
    console.log("Acima do peso")
}

if(imc < 18.5) {
    classificacao = 'Abaixo do peso'
} else if(imc < 25) {
    classificacao = 'Peso normal'
} else if (imc < 30){
    classificacao = sobrepeso
} else if(imc < 35) {
    classificacao = 'Obesidade grau I'
} else if (imc < 40) {
    classificacao = 'Obesidade grau II'
} else {
    classificacao = 'Obesidade III'
}

alert(resultado);
console.log(resultado);