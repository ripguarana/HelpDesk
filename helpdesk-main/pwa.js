// Registra o service worker na primeira abertura do app.
if ("serviceWorker" in navigator && location.protocol !== "file:" &&
    !navigator.serviceWorker.controller) {
    navigator.serviceWorker.register("./service-worker.js").catch(erro => {
        console.error("Não foi possível preparar o modo offline.", erro);
    });
}

const botaoInstalar = document.getElementById("botao-instalar");
const ajudaInstalacao = document.getElementById("ajuda-instalacao");

if (botaoInstalar && ajudaInstalacao) {
    let pedidoInstalacao = null;
    botaoInstalar.hidden = window.matchMedia("(display-mode: standalone)").matches;

    window.addEventListener("beforeinstallprompt", evento => {
        evento.preventDefault();
        pedidoInstalacao = evento;
        ajudaInstalacao.hidden = true;
    });

    botaoInstalar.addEventListener("click", async () => {
        if (!pedidoInstalacao) {
            ajudaInstalacao.hidden = false;
            return;
        }

        const pedido = pedidoInstalacao;
        pedidoInstalacao = null;

        try {
            await pedido.prompt();
        } catch (erro) {
            ajudaInstalacao.hidden = false;
            console.warn("Não foi possível abrir a instalação pelo botão.", erro);
        }
    });

    window.addEventListener("appinstalled", () => {
        pedidoInstalacao = null;
        botaoInstalar.hidden = true;
        ajudaInstalacao.hidden = true;
    });
}
