const CACHE_NAME = "developer-interview-master-v28";
const APP_SHELL = [
  "./",
  "./index.html",
  "./topics.html",
  "./topic.html",
  "./quiz.html",
  "./practice.html",
  "./frontend-practice.html",
  "./backend-practice.html",
  "./progress.html",
  "./login.html",
  "./manifest.webmanifest",
  "./css/style.css",
  "./css/topics.css",
  "./css/topic.css",
  "./css/quiz.css",
  "./css/progress.css",
  "./css/practice.css",
  "./css/frontend-practice.css",
  "./css/backend-practice.css",
  "./css/login.css",
  "./js/app.js",
  "./js/firebase-config.js",
  "./js/firebase-auth.js",
  "./js/storage.js",
  "./js/frontend-storage.js",
  "./js/backend-storage.js",
  "./js/auth-config.js",
  "./js/auth.js",
  "./js/topics.js",
  "./js/topic.js",
  "./js/quiz.js",
  "./js/progress.js",
  "./js/practice.js",
  "./js/frontend-practice.js",
  "./js/backend-practice.js",
  "./data/frontend/practice-questions.js",
  "./data/backend/practice-questions.js",
  "./data/backend/node-study.js",
  "./data/backend/sql-study.js",
  "./data/backend/mongo-study.js",
  "./data/java-topics.js",
  "./data/java/practice-config.js",
  "./data/java/practice-questions.js",
  "./data/java/index.js",
  "./data/java/theory.js",
  "./data/java/fundamentals/index.js",
  "./data/java/fundamentals/what-is.js",
  "./data/java/fundamentals/why.js",
  "./data/java/fundamentals/how-it-works.js",
  "./data/java/fundamentals/quiz-output.js",
  "./data/java/fundamentals/quiz-what.js",
  "./data/java/fundamentals/quiz-why.js",
  "./data/java/data-types-variables.js",
  "./data/java/wrapper-classes.js",
  "./data/java/oop-concepts.js",
  "./data/java/inheritance.js",
  "./data/java/design-patterns.js",
  "./data/java/multithreading/index.js",
  "./data/java/multithreading/what-is.js",
  "./data/java/multithreading/why.js",
  "./data/java/multithreading/how-it-works.js",
  "./data/java/multithreading/easy-answers.js",
  "./data/java/multithreading/quiz-output.js",
  "./data/java/multithreading/quiz-what.js",
  "./data/java/multithreading/quiz-why.js",
  "./data/java/oop-advanced.js",
  "./data/java/strings-immutability.js",
  "./data/java/exceptions-collections.js",
  "./data/java/hashmap-concurrency.js",
  "./data/java/functional-streams.js",
  "./data/java/jvm-system.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    ).then(() => self.clients.claim())
  );
});

// Network-first strategy for navigation and core assets so updates appear immediately
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  const url = new URL(event.request.url);
  const isHtmlOrScript = event.request.mode === "navigate"
    || url.pathname === "/"
    || url.pathname.endsWith(".html")
    || url.pathname.endsWith(".js")
    || url.pathname.endsWith(".css");

  if (isHtmlOrScript && url.origin === self.location.origin) {
    event.respondWith(
      fetch(event.request, { cache: "no-cache" })
        .then((response) => {
          if (response.ok) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(async () => {
          const cached = await caches.match(event.request);
          if (cached) return cached;
          if (event.request.mode === "navigate") return caches.match("./index.html");
          return new Response("Offline", { status: 503, headers: { "Content-Type": "text/plain" } });
        })
    );
    return;
  }

  // Fallback cache-first for images/icons
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (response.ok && url.origin === self.location.origin) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      });
    })
  );
});
