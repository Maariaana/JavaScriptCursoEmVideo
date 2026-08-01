function contar() {
    var inicio = Number(document.getElementById("numeroInicio").value);
    var fim = parseInt(document.getElementById("numeroFim").value);
    var passo = parseInt(document.getElementById("numeroPasso").value);
    var contagem = document.getElementById("contagem");

    let resultado = "";

        for (let i = inicio; i <= fim; i += passo) {
            resultado += i + " ";
        }
    contagem.innerHTML = resultado;
    }
