const form = document.getElementById("formulario")

const nome = document.getElementById("nome_produto")
const codigo = document.getElementById("codigo")
const email = document.getElementById("email")
const telefone = document.getElementById("telefone")
const preco = document.getElementById("preco")
const estoque = document.getElementById("estoque")
const desconto = document.getElementById("desconto")
const valorDesconto = document.getElementById("valor-desconto")

/* VALOR DO SLIDER */
desconto.addEventListener("input", () => {
    valorDesconto.textContent = desconto.value + "%"
})

/* FUNÇÃO PARA MOSTRAR ERRO */
function mostrarErro(input, mensagem) {
    input.style.borderColor = "red"
    alert(mensagem)
}

/* LIMPAR ERRO */
function limparErro(input) {
    input.style.borderColor = "#a5cac7"
}

/* VALIDAÇÃO DO FORM */
form.addEventListener("submit", function(event) {
    event.preventDefault()

    let valido = true

    /* NOME */
    if (nome.value.trim() === "") {
        mostrarErro(nome, "Digite o nome do produto")
        valido = false
        return
    } else {
        limparErro(nome)
    }

    /* CÓDIGO */
    if (codigo.value === "") {
        mostrarErro(codigo, "Digite o código do produto")
        valido = false
        return
    } else {
        limparErro(codigo)
    }

    /* EMAIL */
    if (!email.value.includes("@")) {
        mostrarErro(email, "Digite um email válido")
        valido = false
        return
    } else {
        limparErro(email)
    }

    /* PREÇO */
    if (preco.value <= 0) {
        mostrarErro(preco, "Preço deve ser maior que zero")
        valido = false
        return
    } else {
        limparErro(preco)
    }

    /* ESTOQUE */
    if (estoque.value < 0) {
        mostrarErro(estoque, "Estoque inválido")
        valido = false
        return
    } else {
        limparErro(estoque)
    }

    if (valido) {
        alert("✅ Produto cadastrado com sucesso!")
        form.reset()
        valorDesconto.textContent = "0%"
    }

    function botao() {
        alert('formulario enviado com sucesso')
    }
   
})