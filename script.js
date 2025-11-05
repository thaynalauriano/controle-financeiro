let registros = [];

function adicionar() {
    const descricao = document.getElementById("descricao").value;
    const valor = Number(document.getElementById("valor").value);
    const tipo = document.getElementById("tipo").value;

    if (descricao.trim() === "" || valor <= 0) {
        alert("Preencha a descrição e o valor corretamente!");
        return;
    }

    registros.push({ descricao, valor, tipo });

    atualizarLista();
    atualizarResumo();

    document.getElementById("descricao").value = "";
    document.getElementById("valor").value = "";
}

function atualizarLista() {
    const lista = document.getElementById("lista");
    lista.innerHTML = "";

    registros.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = `${item.descricao} - R$ ${item.valor.toFixed(2)} (${item.tipo})`;
        lista.appendChild(li);
    });
}

function atualizarResumo() {
    let entradas = 0;
    let saídas = 0;

    registros.forEach((item) => {
        if (item.tipo === "entrada") entradas += item.valor;
        else saídas += item.valor;
    });

    document.getElementById("totalEntradas").textContent = entradas.toFixed(2);
    document.getElementById("totalSaidas").textContent = saídas.toFixed(2);
    document.getElementById("saldo").textContent = (entradas - saídas).toFixed(2);
}
