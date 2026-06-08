import "regenerator-runtime";
import CacheHelper from "./utils/cache-helper";

const assetsToCache = [
	"./",
	"./index.html",
	"./sw.bundle.js",
	"./app.webmanifest",
	"./app.bundle.js",
	"./favicon.ico",
	"./main.css",
	"./icon/icons/icon-72x72.png",
	"./icon/icons/icon-96x96.png",
	"./icon/icons/icon-128x128.png",
	"./icon/icons/icon-144x144.png",
	"./icon/icons/icon-152x152.png",
	"./icon/icons/icon-192x192.png",
	"./icon/icons/icon-384x384.png",
	"./icon/icons/icon-512x512.png",
];

self.addEventListener("install", (event) => {
	console.log("Installing Service Worker ...");

	// TODO: Caching App Shell Resource
	event.waitUntil(CacheHelper.cachingAppShell([...assetsToCache]));
});

self.addEventListener("activate", (event) => {
	console.log("Activating Service Worker ...");

	// TODO: Delete old caches
	event.waitUntil(CacheHelper.deleteOldCache());
});

self.addEventListener("fetch", (event) => {
	event.respondWith(CacheHelper.revalidateCache(event.request));
	// TODO: Add/get fetch request to/from caches
});
