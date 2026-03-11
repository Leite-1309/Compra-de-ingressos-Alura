function comprar() {
    
    //recuperando os valores escolhidos para o tipo de lugar e quantidade
    let lugarEscolhido = document.getElementById("tipo-ingresso").value;
    let quantidade = parseInt(document.getElementById("qtd").value);
    
    //subtraindo o valor escolhido do tipo de lugar
    if (lugarEscolhido == "inferior") {
        //colocando um alert avisando que não da para comprar mais ingressos do que o disponível
        if (quantidade > 400) {
            alert ("não há tantos ingressos disponíveis para esse tipo de assento!")
            return;
        }
        
        //alertando quando os ingressos acabarem
        let quantidadeInferior = document.getElementById("qtd-inferior");
        if (quantidadeInferior.innerHTML < quantidade) {
            alert("Não há mais essa quantidade de ingressos disponíveis para esse tipo de assento!");
            return;
        }
        quantidadeInferior.innerHTML = quantidadeInferior.innerHTML - quantidade;
    } else if (lugarEscolhido == "superior") {
        //colocando um alert avisando que não da para comprar mais ingressos do que o disponível
        if (quantidade > 200) {
            alert ("não há tantos ingressos disponíveis para esse tipo de assento!")
            return;
        }
        
        //alertando quando os ingressos acabarem
        let quantidadeSuperior = document.getElementById("qtd-superior");
        if (quantidadeSuperior.innerHTML < quantidade) {
            alert("Não há mais essa quantidade de ingressos disponíveis para esse tipo de assento!");
            return;
        }
        quantidadeSuperior.innerHTML = quantidadeSuperior.innerHTML - quantidade;
    } else if (lugarEscolhido == "pista") {
        //colocando um alert avisando que não da para comprar mais ingressos do que o disponível
        if (quantidade > 100) {
            alert ("não há tantos ingressos disponíveis para esse tipo de assento!")
            return;
        }
        
        //alertando quando os ingressos acabarem
        let quantidadePista = document.getElementById("qtd-pista");
        if (quantidadePista.innerHTML < quantidade) {
            alert("Não há mais essa quantidade de ingressos disponíveis para esse tipo de assento!");
            return;
        }
        quantidadePista.innerHTML = quantidadePista.innerHTML - quantidade;
    }

    document.getElementById("qtd").value = ""

    

}
