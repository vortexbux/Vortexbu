
const inputQnt = document.querySelector('.qnt');
const valorH5 = document.querySelector('#valor h5:nth-child(2) span');
const botaoComprar = document.querySelector('.a');


let valorUnitario = parseFloat(valorH5.textContent.replace(',', '.').replace('$','')) || 5.00;


inputQnt.addEventListener('input', () => {
    let qtd = parseInt(inputQnt.value);
    if (!qtd || qtd < 1) qtd = 1;
    const total = (valorUnitario * qtd).toFixed(2);
    valorH5.textContent = total.replace('.', ',') + '$';
});


botaoComprar.addEventListener('click', (e) => {
    e.preventDefault();
    let qtd = parseInt(inputQnt.value);
    if (!qtd || qtd < 1) qtd = 1;
    const total = (valorUnitario * qtd).toFixed(2);


    const produto = encodeURIComponent('Produto X');


    window.location.href = `pagamento.html?produto=${produto}&qtd=${qtd}&valor=${valorUnitario}`;
});