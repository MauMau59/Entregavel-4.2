import express from "express";
const app = express();

app.get("/cores/:corEscolhida", (req, res) => {
  const corEscolhida = req.params.corEscolhida;
  corEscolhida === "red" &&
    res.send('<h1 style="background-color: red">Vermelho</h1>');

  corEscolhida === "blue" &&
    res.send('<h1 style="background-color: blue">Azul</h1>');

  corEscolhida !== "red" &&
    corEscolhida !== "blue" &&
    res.send("<span>Cor não encontrada</span>");
});

// Experimente acessar /dobrar/12
app.get("/dobrar/:numero", (req, res) => {
  const dobro = Number(req.params.numero) * 2;
  res.send(`<p>O dobro do número é: ${dobro}<p>`);
});

// Experimente acessar /dobrar-varios/2,5,4,2,10
app.get("/dobrar-varios/:numeros", (req, res) => {
  const numeros = req.params.numeros.split(",").map((numero) => Number(numero));
  const dobros = numeros.map((numero) => numero * 2);
  res.send(`<p>Os dobros dos números são: ${dobros.join(", ")}</p>`);
});

// Experimente acessar /oi/Duda/Velho
app.get("/oi/:nome/:sobrenome", (req, res) => {
  const nome = req.params.nome;
  const sobrenome = req.params.sobrenome;
  const nomeCompleto = `${nome} ${sobrenome}`;
  res.send(`Oi, ${nomeCompleto}!`);
});

// Experimente acessar /impares/5,4,3,7,8,1,2
app.get("/impares/:numeros", (req, res) => {
  const numeros = req.params.numeros.split(",").map((numero) => Number(numero));
  const impares = numeros.filter((numero) => numero % 2 !== 0);
  res.send(`<p>Números ímpares: ${impares.join(", ")}</p>`);
});

// Experimente acessar /numeroExtenso/1
app.get("/numeroExtenso/:numero", (req, res) => {
  const numero = Number(req.params.numero);
  const porExtenso = [
    "zero",
    "um",
    "dois",
    "três",
    "quatro",
    "cinco",
    "seis",
    "sete",
    "oito",
    "nove",
    "dez",
  ];

  numero >= 0 &&
    numero <= 10 &&
    res.send(`<p>${porExtenso[numero]}</p>`);

  (numero < 0 || numero > 10) &&
    res.send("<span>Número fora do intervalo (0 a 10)</span>");
});

// Experimente acessar /somatorio/2,5,6,7,2,1
app.get("/somatorio/:numeros", (req, res) => {
  const numeros = req.params.numeros.split(",").map((numero) => Number(numero));
  const soma = numeros.reduce((total, numero) => total + numero, 0);
  res.send(`<p>Somatório: ${soma}</p>`);
});

// Experimente acessar /contar-ate/5
app.get("/contar-ate/:numero", (req, res) => {
  const limite = Number(req.params.numero);
  const contagem = [];

  for (let i = 1; i <= limite; i++) {
    contagem.push(i);
  }

  res.send(`<p>${contagem.join(", ")}</p>`);
});

// Experimente acessar /caixa/blue/200/100
app.get("/caixa/:cor/:largura/:altura", (req, res) => {
  const cor = req.params.cor;
  const largura = req.params.largura;
  const altura = req.params.altura;

  res.send(
    `<div style="background-color: ${cor}; width: ${largura}px; height: ${altura}px;"></div>`
  );
});

app.listen(8080, () => {
  console.log("O servidora esta on!");
});
