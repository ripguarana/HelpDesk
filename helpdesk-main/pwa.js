// Registra o service worker na primeira abertura do app.
if ("serviceWorker" in navigator && location.protocol !== "file:" &&
    !navigator.serviceWorker.controller) {
    navigator.serviceWorker.register("./service-worker.js").catch(erro => {
        console.error("Não foi possível preparar o modo offline.", erro);
    });
}

// Mostra o botão quando o navegador oferece a instalação.
const botaoInstalar = document.getElementById("botao-instalar");

if (botaoInstalar) {
    let pedidoInstalacao = null;

    window.addEventListener("beforeinstallprompt", evento => {
        evento.preventDefault();
        pedidoInstalacao = evento;
        botaoInstalar.hidden = false;
    });

    botaoInstalar.addEventListener("click", async () => {
        if (!pedidoInstalacao) {
            return;
        }

        const pedido = pedidoInstalacao;
        pedidoInstalacao = null;
        botaoInstalar.hidden = true;

        try {
            await pedido.prompt();
        } catch (erro) {
            console.warn("Não foi possível abrir a instalação pelo botão.", erro);
        }
    });

    window.addEventListener("appinstalled", () => {
        pedidoInstalacao = null;
        botaoInstalar.hidden = true;
    });
}
