// Variáveis de controle
let numerosSorteados = [];
const totalNumeros = 75;

// Elementos do DOM
const btnSortear = document.getElementById('btn-sortear');
const btnReiniciar = document.getElementById('btn-reiniciar');
const somBingo = document.getElementById('som-bingo');

// Event Listeners (Ações dos botões)
btnSortear.addEventListener('click', sortearNumero);
btnReiniciar.addEventListener('click', reiniciarJogo);

function sortearNumero() {
    // 1. Verifica se o jogo acabou
    if (numerosSorteados.length >= totalNumeros) {
        alert("Bingo encerrado! Todos os números foram sorteados.");
        return;
    }

    let numero;
    let existe = true;

    // 2. Gera número aleatório único
    while (existe) {
        numero = Math.floor(Math.random() * totalNumeros) + 1;
        if (!numerosSorteados.includes(numero)) {
            existe = false;
        }
    }

    // 3. Salva o número e atualiza
    numerosSorteados.push(numero);
    tocarSom(); // Toca o efeito sonoro
    atualizarTela(numero);
}

function tocarSom() {
    // Reinicia o áudio para zero para permitir cliques rápidos
    somBingo.currentTime = 0;
    somBingo.play().catch(error => {
        console.log("O navegador bloqueou o áudio automático ou arquivo não encontrado.");
    });
}

function atualizarTela(numero) {
    let letra = '';
    let listaId = '';

    // Lógica para definir coluna (B-I-N-G-O)
    if (numero <= 15) {
        letra = 'B';
        listaId = 'list-b';
    } else if (numero <= 30) {
        letra = 'I';
        listaId = 'list-i';
    } else if (numero <= 45) {
        letra = 'N';
        listaId = 'list-n';
    } else if (numero <= 60) {
        letra = 'G';
        listaId = 'list-g';
    } else {
        letra = 'O';
        listaId = 'list-o';
    }

    // Atualiza display grande
    document.getElementById('letra-display').innerText = letra;
    document.getElementById('numero-display').innerText = numero;

    // Adiciona na tabela
    const coluna = document.getElementById(listaId);
    
    // Remove destaque do anterior
    const ultimos = document.querySelectorAll('.latest');
    ultimos.forEach(el => el.classList.remove('latest'));

    // Cria o novo número
    const novoItem = document.createElement('div');
    novoItem.className = 'number-slot latest';
    novoItem.innerText = numero;

    // Adiciona ao final da coluna (embaixo dos outros)
    coluna.appendChild(novoItem);
}

function reiniciarJogo() {
    if (confirm("Deseja começar um novo bingo? Tudo será apagado.")) {
        numerosSorteados = [];
        document.getElementById('letra-display').innerText = "--";
        document.getElementById('numero-display').innerText = "--";

        // Limpa todas as colunas
        const listas = ['list-b', 'list-i', 'list-n', 'list-g', 'list-o'];
        listas.forEach(id => {
            document.getElementById(id).innerHTML = '';
        });
    }
}