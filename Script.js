document.addEventListener("DOMContentLoaded", function() {
  const inputQnt = document.querySelector('.qnt');
  const valorSpan = document.querySelector('#valor h5:nth-child(2) span');


  const urlParams = new URLSearchParams(window.location.search);
  let precoUnitario = parseFloat(urlParams.get('valor')) || 5;


  valorSpan.textContent = `${precoUnitario.toFixed(2).replace('.', ',')}$`;

  
  inputQnt.addEventListener('input', () => {
    let quantidade = Number(inputQnt.value);
    if (!quantidade || quantidade < 1) quantidade = 1;
    const total = quantidade * precoUnitario;
    valorSpan.textContent = `${total.toFixed(2).replace('.', ',')}$`;
  });
});