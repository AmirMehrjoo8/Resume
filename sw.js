const cacheName = "my-cache";

self.addEventListener("install", function(event){
    console.log("Service Worker Installed");

    event.waitUntil(
        caches.open(cacheName).then(function (cache) {
            return cache.addAll([
                "./",
                "./index.html",
                "./en/index.html",
                "./style.css",
                "./app.js"
            ]);
        })
    );
});

self.addEventListener("activate", function(event){
    console.log("Service Worker Activated");
});

self.addEventListener("fetch", function (event){
    event.respondWith(
        caches.match(event.request).then(function (response){
            if(response){
                return response;
            }
            return fetch(event.request).catch(function (){
                return caches.match("./index.html");
            });
        })
    );
});
