"use strict";

const cachePrefix = "unilanguage-app-shell-";
const cacheName = cachePrefix + "__APP_SHELL_VERSION__";
const start = "/app/";
const shell = __APP_SHELL_PATHS__;

self.addEventListener("install", event => {
    event.waitUntil(caches.open(cacheName).then(cache =>
        cache.addAll(shell.map(path => new Request(path, { cache: "reload", redirect: "error" })))));
});

self.addEventListener("activate", event => {
    event.waitUntil((async () => {
        const names = await caches.keys();
        await Promise.all(names.filter(name => name.startsWith(cachePrefix) && name !== cacheName)
            .map(name => caches.delete(name)));
        await self.clients.claim();
    })());
});

self.addEventListener("message", event => {
    if (event.data === "activate-app-update" && event.source?.url &&
        new URL(event.source.url).pathname.startsWith(start)) {
        event.waitUntil(self.skipWaiting());
    }
});

self.addEventListener("fetch", event => {
    const request = event.request;
    const url = new URL(request.url);
    if (url.origin !== self.location.origin || request.method !== "GET") return;

    let key;
    if (request.mode === "navigate" && [start, "/app/index.html", "/app/index"].includes(url.pathname)) {
        key = start;
    } else if (request.mode !== "navigate" && !url.search && shell.includes(url.pathname)) {
        key = url.pathname;
    }
    if (!key) return;
    event.respondWith(caches.open(cacheName).then(async cache =>
        (await cache.match(key)) || fetch(request)));
});
