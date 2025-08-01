let listaDeNumerosSorteados = [],
    limiteNumero = 10,
    numeroSecreto = gerarNumeroAleatorio(),
    tentativas = 1;

function exibirTextoNaTela(tag, texto){
    let campo = document.querySelector(tag);
    //Aqui nós estamos selecionando a tag que colocaremos no parametro e salvando numa variavel chamada campo
    campo.innerHTML = texto;
    //Aqui nós estamos dizendo que vamos alterar o texto dessa variável "campo", e o conteúdo será igual a "texto", ou seja, o que escrevermos.
    if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR';
        utterance.lang = 1.2;
        window.speechSynthesis.speak(utterance);
    } else {
        console.log("Web Speech API não suportada neste navegador");
    }
}
function exibirMensagemInicial(){
exibirTextoNaTela('h1', 'Jogo do Número Secreto');
exibirTextoNaTela('p', `Escolha um número entre 1 e ${limiteNumero}`);
};
// É preciso chamar a função em algum lugar para que ela esteja executando por assim dizer.
exibirMensagemInicial();
function verificarChute() {
    let chute = document.querySelector('input').value;
    console.log(chute == numeroSecreto);
    if (chute == numeroSecreto) {
        let mensagemTentativas;
        tentativas == 1
            ? mensagemTentativas = 'Voce acertou na primeira tentativa :D Parabéns <3'
            : mensagemTentativas = `Voce acertou em ${tentativas} tentativas!`
        exibirTextoNaTela('h1', 'Acertou!');
        exibirTextoNaTela('p', mensagemTentativas);
        // É preciso fazer dessa forma, caso contrário o HTML vai é mostrar na tela o código.
        document.getElementById('reiniciar').removeAttribute('disabled');
        // Aqui estamos removendo o atributo 'desativado'para habilitar o botão de jogar novamente quando acertamos
    } else {
        chute > numeroSecreto 
            ? exibirTextoNaTela('p', 'Chuta mais baixo')
            : exibirTextoNaTela('p', 'Chuta mais alto');
    }
    tentativas++;
    limparCampo();
}
function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * limiteNumero + 1),
        quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;
    // testei e funcionou: listaDeNumerosSorteados.length == limiteNumero
    if (quantidadeDeElementosNaLista == limiteNumero) {
        listaDeNumerosSorteados = [];
    }
    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    } else {
        listaDeNumerosSorteados.push(numeroEscolhido)
        console.log(listaDeNumerosSorteados)
        return numeroEscolhido;
    }
}
function limparCampo() {
    chute = document.querySelector('input');
    chute.value = '';
}
function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true)
    // Queremos que o botão de novo jogo esteja habilitado apenas quando nós acertamos o chute, portanto, estamos reabilitando o atributo "desativado"
}

