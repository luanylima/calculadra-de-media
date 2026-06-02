function obterMedia(n1, n2, n3) {
    return (n1 + n2 + n3) / 3;
}

function verificarStatus(media) {
    if (media >= 6) {
        return "APROVADO";
    } else {
        return "REPROVADO";
    }
}
function executar() {
    let valor1 = parseFloat(document.getElementById('nota1').value);
    let valor2 = parseFloat(document.getElementById('nota2').value);
    let valor3 = parseFloat(document.getElementById('nota3').value);
    
    let elementoResultado = document.getElementById('resultado');

    if (isNaN(valor1) || isNaN(valor2) || isNaN(valor3)) {
        elementoResultado.innerText = "Por favor, digite as 3 notas.";
        elementoResultado.className = ""; 
        return;
    }

    let mediaFinal = obterMedia(valor1, valor2, valor3);
    let resultadoStatus = verificarStatus(mediaFinal);
    
    elementoResultado.innerText = "Média: " + mediaFinal.toFixed(1) + " - Status: " + resultadoStatus;
    
    if (resultadoStatus === "APROVADO") {
        elementoResultado.className = "aprovado";
    } else {
        elementoResultado.className = "reprovado";
    }
}
