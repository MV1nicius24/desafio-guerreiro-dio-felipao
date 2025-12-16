// Variaveis representando o nome, xp do heroi atual e o nivel
let nome = "Marcos";
let xp = 10000;
let nivel = "";

// Laço de repetição
for (let i = 0; i < 1; i++) {
  // Estrutura de Decisão utilizando if, else if e else juntamente com operadores Logicos/Relacionais
  if (xp <= 1000) {
    nivel = "Ferro";
  } else if (xp >= 1001 && xp <= 2000) {
    nivel = "Bronze";
  } else if (xp >= 2001 && xp <= 5000) {
    nivel = "Prata";
  } else if (xp >= 5001 && xp <= 7000) {
    nivel = "Ouro";
  } else if (xp >= 7001 && xp <= 8000) {
    nivel = "Platina";
  } else if (xp >= 8001 && xp <= 9000) {
    nivel = "Ascendente";
  } else if (xp >= 9001 && xp <= 10000) {
    nivel = "Imortal";
  } else {
    nivel = "Radiante";
  }
}

// Saida de mensagem mostrando o nome do heroi e o nivel atual conforme sua XP
console.log("O Herói de nome " + nome + " está no nível de " + nivel);
