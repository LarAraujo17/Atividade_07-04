// Preços dos combustíveis
const precoGasolina = 6.69;
const precoEtanol = 5.85;
const precoDiesel = 6.10;

// Função para formatar moeda
const formatarMoeda = (valor) => {
    return valor.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
};

// Função para validar valor (SEM limpar resultado automaticamente)
const validarValor = (valor, nomeCampo) => {
    if (valor === '' || valor === null) {
        alert(`O campo ${nomeCampo} não pode estar vazio!`);
        return false;
    }

    const numero = parseFloat(valor);

    if (isNaN(numero)) {
        alert(`O campo ${nomeCampo} deve conter um número válido!`);
        return false;
    }

    if (numero < 0) {
        alert(`O campo ${nomeCampo} não pode ser negativo!`);
        return false;
    }

    return true;
};

// Função principal
const atualizarValor = () => {
    let tipo = document.getElementById("combustivel").value;
    let litros = document.getElementById("litros").value;

    // Não faz nada se ainda não selecionou tudo
    if (tipo === "" || litros === "") {
        return;
    }

    if (!validarValor(litros, "Quantidade de litros")) {
        return;
    }

    let litrosNum = parseFloat(litros);
    let precoPorLitro = 0;

    switch (tipo) {
        case "gasolina":
            precoPorLitro = precoGasolina;
            break;
        case "etanol":
            precoPorLitro = precoEtanol;
            break;
        case "diesel":
            precoPorLitro = precoDiesel;
            break;
    }

    let total = precoPorLitro * litrosNum;

    document.getElementById("resultado").innerHTML = formatarMoeda(total);
};

// EVENTOS
document.addEventListener('DOMContentLoaded', () => {
    const combustivel = document.getElementById("combustivel");
    const litros = document.getElementById("litros");

    combustivel.addEventListener("change", atualizarValor);
    litros.addEventListener("input", atualizarValor);

    // ENTER NÃO LIMPA OS DADOS
    litros.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            e.preventDefault(); // impede reload
            atualizarValor();
        }
    });
});