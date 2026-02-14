self.addEventListener("install", (e) => {
    console.log("Service Worker: Installed");
});

self.addEventListener("fetch", (e) => {
    // Biarkan browser mengambil data seperti biasa
    e.respondWith(fetch(e.request));
});