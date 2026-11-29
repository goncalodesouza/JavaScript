function somarValores(lista) {
  let totalAcumulado = 0;
  for (let c = 0; c < lista.length; c++) {
    totalAcumulado += lista[c];
  }
  return totalAcumulado.toFixed(2);
}
console.log(somarValores([24.6, 5.5, 12]));
