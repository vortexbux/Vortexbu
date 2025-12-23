
const urlParams = new URLSearchParams(window.location.search);
const produto = urlParams.get('produto') || "Produto X";
const quantidade = parseInt(urlParams.get('qtd')) || 1;
const valorUnitario = parseFloat(urlParams.get('valor')) || 0;


document.getElementById('produto').innerText = produto;
document.getElementById('quantidade').innerText = quantidade;
document.getElementById('valorUnitario').innerText = valorUnitario.toFixed(2);
document.getElementById('valorTotal').innerText = (valorUnitario * quantidade).toFixed(2);


document.getElementById('pagamentoForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const nome = document.getElementById('nome').value;
    const nascimento = document.getElementById('nascimento').value;
    const email = document.getElementById('email').value;
    const nick = document.getElementById('nick').value;
    const total = (valorUnitario * quantidade).toFixed(2);

  
    const mensagem = `Pedido: ${produto}\nQuantidade: ${quantidade}\nTotal: R$ ${total}\n\nComprador:\nNome: ${nome}\nData de Nascimento: ${nascimento}\nEmail: ${email}\nNick: ${nick}`;

    alert("PIX gerado com sucesso!\n\n" + mensagem);

  
    this.reset();
});