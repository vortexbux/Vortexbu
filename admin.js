// Simulação de dados
const compras = [
  {id:1, produto:'10k Robux', quantidade:2, total:1211.98, status:'pendente', data:'2025-12-22'},
  {id:2, produto:'5k Robux', quantidade:1, total:204.99, status:'realizado', data:'2025-12-21'},
  {id:3, produto:'Blox Fruits Pack 1', quantidade:3, total:1500.00, status:'realizado', data:'2025-12-22'},
  {id:4, produto:'15k Robux', quantidade:1, total:5000.99, status:'realizado', data:'2025-12-22'},
  {id:5, produto:'20k Robux', quantidade:1, total:7005.99, status:'realizado', data:'2025-12-22'},

  {id:6, produto:'2k Robux', quantidade:4, total:3009.96, status:'pendente', data:'2025-12-23'},
  {id:7, produto:'Blox Fruits Pack 3', quantidade:2, total:809.98, status:'realizado', data:'2025-12-21'},
  {id:8, produto:'1k Robux', quantidade:10, total:5000.00, status:'realizado', data:'2025-12-21'},
  {id:9, produto:'Roube um Brainrot Básico', quantidade:1, total:1009.99, status:'pendente', data:'2025-12-22'},
  {id:10, produto:'Roube um Brainrot Premium', quantidade:1, total:4009.99, status:'realizado', data:'2025-12-22'},

  {id:11, produto:'Blox Fruits Pack 5', quantidade:1, total:909.99, status:'realizado', data:'2025-12-22'},
  {id:12, produto:'5k Robux', quantidade:3, total:704.97, status:'pendente', data:'2025-12-22'},
  {id:13, produto:'10k Robux', quantidade:1, total:509.99, status:'realizado', data:'2025-12-21'},
  {id:14, produto:'20k Robux', quantidade:2, total:151.98, status:'realizado', data:'2025-12-21'},
  {id:15, produto:'Blox Fruits Pack 9', quantidade:1, total:129.99, status:'pendente', data:'2025-12-22'}
];

// Toggle sidebar mobile
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
menuToggle.addEventListener('click', () => sidebar.classList.toggle('active'));

// Função cards resumo
function criarCardsResumo() {
  const pendentes = compras.filter(c => c.status==='pendente').length;
  const realizados = compras.filter(c => c.status==='realizado').length;
  const hoje = '2025-12-22';
  const faturamentoDia = compras.filter(c=>c.status==='realizado' && c.data===hoje).reduce((a,b)=>a+b.total,0).toFixed(2);
  const mes = '2025-12';
  const faturamentoMes = compras.filter(c=>c.status==='realizado' && c.data.startsWith(mes)).reduce((a,b)=>a+b.total,0).toFixed(2);

  return `
    <div class="cards">
      <div class="card"><h3>Pagamentos Pendentes</h3><p>${pendentes}</p></div>
      <div class="card"><h3>Pagamentos Realizados</h3><p>${realizados}</p></div>
      <div class="card"><h3>Faturamento Hoje</h3><p>R$ ${faturamentoDia}</p></div>
      <div class="card"><h3>Faturamento Mês</h3><p>R$ ${faturamentoMes}</p></div>
    </div>
  `;
}

// Tabela de compras
function criarTabela(dados) {
  let html = '<table><tr><th>ID</th><th>Produto</th><th>Quantidade</th><th>Total</th><th>Status</th><th>Data</th></tr>';
  dados.forEach(c=>{
    html += `<tr>
      <td>${c.id}</td>
      <td>${c.produto}</td>
      <td>${c.quantidade}</td>
      <td>R$ ${c.total.toFixed(3)}</td>
      <td>${c.status}</td>
      <td>${c.data}</td>
    </tr>`;
  });
  html += '</table>';
  return html;
}

// Menu
document.getElementById('dashboardLink').addEventListener('click', () => {
  conteudo.innerHTML = `<h1>Dashboard</h1>` + criarCardsResumo() + `<canvas id="graficoFaturamento" height="200"></canvas>`;
  criarGrafico();
});

document.getElementById('comprasLink').addEventListener('click', () => {
  conteudo.innerHTML = `<h1>Compras</h1>` + criarTabela(compras);
});

document.getElementById('pagPendentesLink').addEventListener('click', () => {
  const pendentes = compras.filter(c => c.status==='pendente');
  conteudo.innerHTML = `<h1>Pagamentos Pendentes</h1>` + criarTabela(pendentes);
});

document.getElementById('pagRealizadosLink').addEventListener('click', () => {
  const realizados = compras.filter(c => c.status==='realizado');
  conteudo.innerHTML = `<h1>Pagamentos Realizados</h1>` + criarTabela(realizados);
});

// Gráfico Chart.js
function criarGrafico() {
  const ctx = document.getElementById('graficoFaturamento').getContext('2d');
  const labels = [...new Set(compras.map(c => c.data))];
  const data = labels.map(d => compras.filter(c => c.data===d && c.status==='realizado').reduce((a,b)=>a+b.total,0));

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [{
        label: 'Faturamento Diário',
        data: data,
        backgroundColor: '#063162'
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: { beginAtZero: true }
      }
    }
  });
}

// Inicializa dashboard
document.getElementById('dashboardLink').click();