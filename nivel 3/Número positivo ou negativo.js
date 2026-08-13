function verificarNumero(numero) {
  if (numero > 0) {
    return "Positivo";
  } else if (numero < 0) {
    return "Negativo";
  } else {
    return "Zero";
  }
}

console.log(verificarNumero(10));  
console.log(verificarNumero(-5));  
console.log(verificarNumero(0));   