function calcularDesconto(preco, percentual) {
  let desconto = (preco * percentual) / 100;
  return preco - desconto;
}

console.log(calcularDesconto(200, 10)); 
console.log(calcularDesconto(100, 15)); 
console.log(calcularDesconto(50, 50));  