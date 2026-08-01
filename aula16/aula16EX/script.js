let valores = [];
var sel = document.getElementById('selValor');
var res = document.getElementById('res');

function adicionar() {
    let num = Number(document.getElementById('num').value);
    res.innerHTML = "";
   

    if (num < 1 || num > 100) {
        alert('Valor inválido! Digite um número entre 1 e 100.');
    } else if (valores.includes(num)) {
        alert('Valor já adicionado! Digite um número diferente.');
    } else {
        valores.push(num);
        document.getElementById('selValor').innerHTML += `<option value="${num}">${num}</option>`;
        document.getElementById('num').value = '';
    }
    num.value = '';
    num.focus();
    /*
    if (num >= 1 && num <= 100 && !valores.includes(num)) {
        valores.push(num);
        //let item = document.createElement('option');
        //item.text = `Value ${num} added.`;
        //sel.appendChild(item);
        document.getElementById('selValor').innerHTML += `<option value="${num}">${num}</option>`;
        //sel.innerHTML += `<option value="${num}">${num}</option>`;
        document.getElementById('num').value = '';
    } else {
        alert('Valor inválido! Digite um número entre 1 e 100 e que não esteja na lista.');
    }
        */
}

function finalizar() {
    if (valores.length === 0) {
        alert('Adicione valores antes de finalizar!');
        return;
    } else {
        let total = valores.length;

        let maior = valores[0];
        let menor = valores[0];
        let soma = 0;
        for(let i = 0; i < valores.length; i++) {
            soma += valores[i];
            if (valores[i] > maior) {
                maior = valores[i];
            }
            if (valores[i] < menor) {
                menor = valores[i];
            }
        }

        let media = soma / total;

        document.getElementById('res').innerHTML = `
            Quantidade de valores: ${total}<br>
            Maior valor: ${maior}<br>
            Menor valor: ${menor}<br>
            Soma dos valores: ${soma}<br>
            Média dos valores: ${media.toFixed(2)}<br>
        `;
    }

    
}
