const botao = document.getElementById("pedido")
const botaorenviar = document.getElementById("enviar-pedido")
const janela = document.getElementById("pedidos")
const janelaenviar = document.getElementById("telinha")
const dia = document.getElementById("dia")
const hora = document.getElementById("horario")
const servico = document.getElementById("tipo")

botao.addEventListener("click", (evento) => {
    evento.stopPropagation()
    janela.classList.toggle("ativo")
})

janela.addEventListener("click", (evento) => {
    if (evento.target === janela) {
        janela.classList.remove("ativo")
    }
})

botaorenviar.addEventListener("click", () => {
    janelaenviar.classList.add("ativo")

    dia.value = "none"
    hora.value = ""
    servico.value = "none"

    setTimeout(() => {
        janelaenviar.classList.remove("ativo")
    }, 3000)
})