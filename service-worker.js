const CACHE_NAME = "agrogestor-v1";

const ARQUIVOS = [
    "./",
    "./index.html",
    "./manifest.json",
    "./icones/icon-192.png",
    "./icones/icon-512.png"
];

// Instalação
self.addEventListener("install", event => {

    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(ARQUIVOS))
            .then(() => self.skipWaiting())
    );

});

// Ativação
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

// Requisições
self.addEventListener("fetch", event => {

    const requisicao = event.request;

    if (requisicao.method !== "GET") return;

    const url = new URL(requisicao.url);

    // Não interceptar Supabase ou outros serviços externos.
    if (url.origin !== self.location.origin) return;

    if (requisicao.mode === "navigate") {

        event.respondWith(

            fetch(requisicao)
                .then(resposta => {

                    if (resposta.ok) {

                        const copia = resposta.clone();

                        caches.open(CACHE_NAME)
                            .then(cache =>
                                cache.put(requisicao, copia)
                            );

                    }

                    return resposta;

                })

                .catch(async () => {

                    const pagina = await caches.match(requisicao);

                    if (pagina) return pagina;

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