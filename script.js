const botao = document.querySelector("button");
const mensagem = document.querySelector("#mensagem");
const campoResposta = document.querySelector("#resposta");

const respostaCorreta = 27;

function verificarResposta(respostaUsuario) {
    if (respostaUsuario === respostaCorreta) {
        mensagem.textContent = "Certo.";
    } else {
        mensagem.textContent = "Errado.";
    }
}

botao.addEventListener("click", function() {
    const respostaUsuario = Number(campoResposta.value);
    verificarResposta(respostaUsuario);
});