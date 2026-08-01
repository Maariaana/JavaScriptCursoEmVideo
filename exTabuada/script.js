function calcularTabuada() {
    var numero = Number(document.getElementById("numeroTabuada").value);
    var resultado = document.getElementById("selTab");

    resultado.innerHTML = "";
    for (let i = 0; i <= 10; i++) {
        let item = document.createElement("option");
        item.text = numero + " x " + i + " = " + (numero * i);
        resultado.appendChild(item);
    }
}


