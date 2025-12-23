document.getElementById('suporteForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const nome = document.getElementById('nome').value;
  const email = document.getElementById('email').value;
  const mensagem = document.getElementById('mensagem').value;


  const numeroWhats = ''; // 55 = Brasil,  = DDD, 


  const texto = `Olá, meu nome é ${nome}. \nE-mail: ${email}\nMensagem: ${mensagem}`;


  const url = `https://wa.me/${numeroWhats}?text=${encodeURIComponent(texto)}`;
  window.open(url, '_blank');


  this.reset();
});