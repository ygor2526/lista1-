function verificarAprovacao(media) {
  if (media >= 6) {
    return "Aprovado";
  } else {
    return "Reprovado";
  }
}

console.log(verificarAprovacao(8.5)); 
console.log(verificarAprovacao(6.0)); 
console.log(verificarAprovacao(5.9));