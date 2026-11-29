function calcularTotal(precoUnitario, quantidade, taxa = 0.23) {
  let valorBase = precoUnitario * quantidade;
  let addTaxa = valorBase * (1 + taxa);
  return addTaxa;
}
console.log(calcularTotal(10, 2));
