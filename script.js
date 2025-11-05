const calcularBtn = document.getElementById('calcularBtn');
const resultado = document.getElementById('resultado');

calcularBtn.addEventListener('click', () => {
  const valorTotal = parseFloat(document.getElementById('valorTotal').value);
  const valorPago = parseFloat(document.getElementById('valorPago').value);

  if (isNaN(valorTotal) || isNaN(valorPago)) {
    resultado.textContent = "Por favor, preencha os dois valores corretamente.";
    return;
  }

  if (valorPago < valorTotal) {
    resultado.textContent = "O valor pago é menor que o valor total!";
    return;
  }

  const troco = valorPago - valorTotal;
  resultado.textContent = `Troco: R$ ${troco.toFixed(2)}`;
});
