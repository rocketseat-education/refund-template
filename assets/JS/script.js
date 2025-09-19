// Todos os elementos do formulário:

const amount = document.getElementById("amount");


// CODIGO:

amount.oninput = () => {
    
    let value = amount.value.replace(/\D/g, "") // VERIFICA SE EXISTE APENAS NÚMEROS.
    amount.value = formatCurrencyBRL(value); // APLICA AO INPUT.

}

// Criando uma função para formatar o input para "R$":

function formatCurrencyBRL(value) {
    //Formata o valor no padrão BRL
    value = value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    })

    return value;
}
