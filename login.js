<script>
const inputs = document.querySelectorAll('.code');

inputs.forEach((input, index) => {
  input.addEventListener('input', () => {
    if (input.value && index < inputs.length - 1) {
      inputs[index + 1].focus();
    }
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Backspace' && !input.value && index > 0) {
      inputs[index - 1].focus();
    }
  });
});

<script>
const senhaCorreta = "aranha09";
const emailCorreto = "icarocoo123@gmail.com";
let codigoGerado = "";

// Quando apertar ENTER no celular
document.getElementById("email").addEventListener("keydown", function(e) {
  if (e.key === "Enter") {
    verificarSenhaEmail();
  }
});

function verificarSenhaEmail() {
  const senha = document.getElementById("senha").value;
  const email = document.getElementById("email").value;

  if (senha === senhaCorreta && email === emailCorreto) {
    // Gera código de 6 dígitos
    codigoGerado = Math.floor(100000 + Math.random() * 900000).toString();

    console.log("Código enviado (simulação):", codigoGerado);
    alert("Código enviado para o e-mail (simulação)");

    document.querySelector(".code-area").style.display = "block";
  } else {
    alert("Senha ou e-mail incorretos");
  }
}

// Clique em entrar
document.getElementById("entrar").addEventListener("click", function(e) {
  e.preventDefault();

  const code = document.getElementById("code").value;
  const error = document.getElementById("error");

  if (code === codigoGerado) {
    window.location.href = "admin/admin.html";
  } else {
    error.textContent = "Código incorreto";
  }
});
</script>