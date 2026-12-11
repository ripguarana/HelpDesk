const PREFIXO_CACHE = "helpdesk-escolar-";
const NOME_CACHE = PREFIXO_CACHE + "v5";

const ARQUIVOS_OFFLINE = [
    "./",
    "./index.html",
    "./chamados.html",
    "./style.css",
    "./JS/storage.js",
    "./app.js",
    "./chamados.js",
    "./pwa.js",
    "./manifest.json",
    "./imagens/logo-helpdesk-192.png",
    "./imagens/logo-helpdesk.png"
];
const URLS_OFFLINE = ARQUIVOS_OFFLINE.map(arquivo => new URL(arquivo, self.location.href).href);

// Guarda os arquivos antes de liberar o modo offline.
self.addEventListener("install", evento => {
    const arquivos = ARQUIVOS_OFFLINE.map(arquivo =>
        new Request(arquivo, { cache: "reload" })
    );

    evento.waitUntil(
        caches.open(NOME_CACHE).then(cache => cache.addAll(arquivos))
    );
});

self.addEventListener("activate", evento => {
    evento.waitUntil(ativarModoOffline());
});

async function ativarModoOffline() {
    const nomes = await caches.keys();
    const cachesAntigos = nomes.filter(nome =>
        nome.startsWith(PREFIXO_CACHE) && nome !== NOME_CACHE
    );

    await Promise.all(cachesAntigos.map(nome => caches.delete(nome)));
    await self.clients.claim();
}

self.addEventListener("fetch", evento => {
    const requisicao = evento.request;
    const url = new URL(requisicao.url);
    url.search = "";
    url.hash = "";

    if (requisicao.method !== "GET" || !URLS_OFFLINE.includes(url.href)) {
        return;
    }

    evento.respondWith(buscarArquivo(requisicao, url.href));
});

// Usa a versão mais recente quando há internet e a cópia quando estiver offline.
async function buscarArquivo(requisicao, endereco) {
    let resposta;

    try {
        resposta = await fetch(requisicao);
    } catch {
        const cache = await caches.open(NOME_CACHE);
        return (await cache.match(endereco)) || Response.error();
    }

    if (resposta.ok) {
        try {
            const cache = await caches.open(NOME_CACHE);
            await cache.put(endereco, resposta.clone());
        } catch (erro) {
            console.warn("Não foi possível atualizar a cópia offline.", erro);
        }
    }

    return resposta;
}
