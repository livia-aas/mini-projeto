
let pontuacaoA = 0;
let pontuacaoB = 0;

function atualizarPlacar() {

    document.getElementById("pontosA").textContent = pontuacaoA;
    document.getElementById("pontosB").textContent = pontuacaoB;

    let mensagem = document.getElementById("mensagem");

    let equipeA = document.getElementById("pontosA");
    let equipeB = document.getElementById("pontosB");

    equipeA.classList.remove("vencedor");
    equipeB.classList.remove("vencedor");

    if (pontuacaoA > pontuacaoB) {
        mensagem.textContent = "Equipe A está vencendo!";
        equipeA.classList.add("vencedor");

    } else if (pontuacaoB > pontuacaoA) {
        mensagem.textContent = "Equipe B está vencendo!";
        equipeB.classList.add("vencedor");

    } else {
        mensagem.textContent = "O jogo está empatado!";
    }
}

function adicionarPonto(equipe) {

    if (equipe === "A") {
        pontuacaoA++;
    } else {
        pontuacaoB++;
    }

    atualizarPlacar();
}

function retirarPonto(equipe) {

    if (equipe === "A" && pontuacaoA > 0) {
        pontuacaoA--;
    }

    if (equipe === "B" && pontuacaoB > 0) {
        pontuacaoB--;
    }

    atualizarPlacar();
}

function zerarPlacar() {

    pontuacaoA = 0;
    pontuacaoB = 0;

    atualizarPlacar();
}
