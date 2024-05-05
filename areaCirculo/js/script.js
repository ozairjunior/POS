document.getElementById('formCirculo').addEventListener('submit', function(event) {
    
    event.preventDefault();

    const raioInput = document.getElementById('raio');
    const raio = parseFloat(raioInput.value);

    const area = Math.PI * raio ** 2;

    exibirResultado(area);
});

function exibirResultado(area) {

    const resultadoElemento = document.getElementById('resultado');
    
    const textoResultado = `A área do círculo é: ${area.toFixed(10)}`;

    resultadoElemento.innerText = textoResultado;
}
