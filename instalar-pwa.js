// ========================================
// AGROGESTOR+
// SISTEMA DE INSTALAÇÃO PWA
// ========================================


// REGISTRAR SERVICE WORKER
if ("serviceWorker" in navigator) {

    window.addEventListener("load", async () => {

        try {

            const registro = await navigator.serviceWorker.register(
                "./service-worker.js"
            );

            console.log(
                "AgroGestor+ registrado com sucesso!",
                registro
            );

        } catch (erro) {

            console.error(
                "Erro ao registrar Service Worker:",
                erro
            );

        }

    });

}


// EVENTO DE INSTALAÇÃO
let eventoInstalacao = null;


// VERIFICAR SE JÁ ESTÁ INSTALADO
function verificarInstalacao() {

    const instalado =
        window.matchMedia("(display-mode: standalone)").matches ||
        window.navigator.standalone === true;

    const botao = document.getElementById("instalarAgroGestor");

    if (instalado && botao) {

        botao.textContent = "AGROGESTOR+ INSTALADO";

        botao.disabled = true;

    }

}


// RECEBER EVENTO DE INSTALAÇÃO
window.addEventListener("beforeinstallprompt", event => {

    event.preventDefault();

    eventoInstalacao = event;

    console.log("AgroGestor+ disponível para instalação!");

});


// DETECTAR INSTALAÇÃO CONCLUÍDA
window.addEventListener("appinstalled", () => {

    console.log("AgroGestor+ instalado!");

    eventoInstalacao = null;

    const botao = document.getElementById("instalarAgroGestor");

    if (botao) {

        botao.textContent = "AGROGESTOR+ INSTALADO";

        botao.disabled = true;

    }

});


// BOTÃO DE INSTALAÇÃO
document.addEventListener("DOMContentLoaded", () => {

    const botao = document.getElementById("instalarAgroGestor");

    if (!botao) return;


    // Verificar instalação atual
    verificarInstalacao();


    // Ação do botão
    botao.addEventListener("click", async () => {

        if (eventoInstalacao) {

            eventoInstalacao.prompt();

            const resultado = await eventoInstalacao.userChoice;

            if (resultado.outcome === "accepted") {

                botao.textContent = "INSTALAÇÃO SOLICITADA!";

            }

            eventoInstalacao = null;

        } else {

            alert(

                "Para instalar o AgroGestor+:\n\n" +

                "ANDROID:\n" +
                "Abra o menu do Chrome e escolha 'Instalar aplicativo' ou 'Adicionar à tela inicial'.\n\n" +

                "IPHONE:\n" +
                "Abra o Safari, toque em Compartilhar e escolha 'Adicionar à Tela de Início'.\n\n" +

                "COMPUTADOR:\n" +
                "No Chrome ou Edge, procure a opção de instalação na barra de endereço ou no menu do navegador."

            );

        }

    });

});