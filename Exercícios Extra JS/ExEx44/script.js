function calcularTotal(precoUnitario, quantidade, taxa = 0.23) {
  let valorBase = precoUnitario * quantidade;
  let valorTotal = valorBase * (1 + taxa);
  return valorTotal;
}
function formatarLinha(nomeProduto, precoUnitario, quantidade, taxa = 0.23) {
  let total = calcularTotal(precoUnitario, quantidade, taxa);
  total.toFixed(2);
  return `${nomeProduto} (${quantidade}x) — Total: ${total.toFixed(2)}`;
}
console.log(formatarLinha("Caderno", 10, 2));
