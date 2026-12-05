// REGISTRAR SERVICE WORKER
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./service-worker.js")
            .then(registro => {
                console.log("AgroGestor+ registrado!", registro);
            })
            .catch(erro => {
                console.error("Erro no Service Worker:", erro);
            });
    });
}

// EVENTO DE INSTALAÇÃO
let eventoInstalacao = null;

window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    eventoInstalacao = event;
});

// BOTÃO DE INSTALAÇÃO
document.addEventListener("DOMContentLoaded", () => {

    const botao = document.getElementById("instalarAgroGestor");

    if (!botao) return;

    botao.addEventListener("click", async () => {

        if (eventoInstalacao) {

            eventoInstalacao.prompt();

            const resultado = await eventoInstalacao.userChoice;

            if (resultado.outcome === "accepted") {
                botao.textContent = "APLICATIVO INSTALADO!";
            }

            eventoInstalacao = null;

        } else {

            alert(
                "Para instalar o AgroGestor+:\n\n" +
                "Android: abra o menu do Chrome e procure 'Instalar aplicativo'.\n\n" +
                "iPhone: abra o Safari, toque em Compartilhar e escolha 'Adicionar à Tela de Início'.\n\n" +
                "Computador: procure a opção de instalação no menu do Chrome ou Edge."
            );

        }

    });

});