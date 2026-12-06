const CACHE_NAME = "agrogestor-v2";

const ARQUIVOS = [
    "./",
    "./index.html",
    "./manifest.json",
    "./icones/icon-192.png",
    "./icones/icon-512.png"
];

// INSTALAÇÃO
self.addEventListener("install", event => {

    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(ARQUIVOS))
            .then(() => self.skipWaiting())
    );

});

// ATIVAÇÃO
self.addEventListener("activate", event => {

    event.waitUntil(

        caches.keys().then(chaves => {

            return Promise.all(

                chaves
                    .filter(chave =>
                        chave.startsWith("agrogestor-") &&
                        chave !== CACHE_NAME
                    )
                    .map(chave => caches.delete(chave))

            );

        }).then(() => self.clients.claim())

    );

});

// REQUISIÇÕES
self.addEventListener("fetch", event => {

    const requisicao = event.request;

    if (requisicao.method !== "GET") return;

    const url = new URL(requisicao.url);

    // Não interceptar Supabase ou serviços externos.
    if (url.origin !== self.location.origin) return;

    // Não armazenar páginas HTML com informações dos usuários.
    if (requisicao.mode === "navigate") {

        event.respondWith(

            fetch(requisicao)
                .catch(async () => {

                    // Se estiver sem internet, tenta abrir a página inicial.
                    const inicio = await caches.match("./index.html");

                    if (inicio) return inicio;

                    return new Response(
                        "Você está sem conexão. Conecte-se à internet para acessar o AgroGestor+.",
                        {
                            headers: {
                                "Content-Type": "text/plain; charset=utf-8"
                            }
                        }
                    );

                })

        );

    }

});