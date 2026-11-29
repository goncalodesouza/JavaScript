function textoValido(valor) {
  let limpo = valor.trim();
  if (limpo.length > 0) {
    return true;
  } else {
    return false;
  }
}

console.log(textoValido("Compra café"));
