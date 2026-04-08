function calcularMedia() {
    // 1. Captura os valores dos inputs pelo ID
    const num1 = parseFloat(document.getElementById('numero1').value);
    const num2 = parseFloat(document.getElementById('numero2').value);
    const divResultado = document.getElementById('resultado');

    // 2. Validação simples para evitar campos vazios (NaN)
    if (isNaN(num1) || isNaN(num2)) {
        divResultado.innerHTML = "<p style='color: red;'>Por favor, digite números válidos!</p>";
        return;
    }

    // 3. Lógica do cálculo
    const media = (num1 + num2) / 2;

    // 4. Exibe o resultado na tela
    divResultado.innerHTML = `A média é: <strong>${media.toFixed(2)}</strong>`;
}