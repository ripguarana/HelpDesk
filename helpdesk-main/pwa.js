// Registra o service worker na primeira abertura do app.
if ("serviceWorker" in navigator && location.protocol !== "file:" &&
    !navigator.serviceWorker.controller) {
    navigator.serviceWorker.register("./service-worker.js").catch(erro => {
        console.error("Não foi possível preparar o modo offline.", erro);
    });
}
