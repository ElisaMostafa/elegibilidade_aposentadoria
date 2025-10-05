// Elegibilidade para Aposentadoria
function verificarAposentadoria() {
    const idade = parseInt(document.getElementById("idade").value);
    const contribuicao = parseInt(document.getElementById("contribuicao").value);
    const resultado = document.getElementById("resultado-aposentadoria");
    if (idade >= 65 || contribuicao >= 30) {
      resultado.textContent = "Você já pode se aposentar!";
      resultado.style.color = "green";
    } else {
      resultado.textContent = "Você ainda não pode se aposentar!";
      resultado.style.color = "red";
    }
   }
