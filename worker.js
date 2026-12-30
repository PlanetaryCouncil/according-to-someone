// Serves the static site. The files in public/ are bundled into the Worker.
import html from "./public/index.html";
import list from "./public/list.webp";
import atlas from "./public/atlas.webp";
import poster from "./public/poster.webp";
import icecube from "./public/icecube.webp";
import towers from "./public/towers.webp";
import preview from "./public/preview.jpg";
import font from "./public/figtree.woff2";
import fontExt from "./public/figtree-ext.woff2";

const files = {
  "/": [html, "text/html; charset=utf-8", 300],
  "/list.webp": [list, "image/webp", 86400],
  "/atlas.webp": [atlas, "image/webp", 86400],
  "/poster.webp": [poster, "image/webp", 86400],
  "/icecube.webp": [icecube, "image/webp", 86400],
  "/towers.webp": [towers, "image/webp", 86400],
  "/preview.jpg": [preview, "image/jpeg", 86400],
  "/figtree.woff2": [font, "font/woff2", 86400],
  "/figtree-ext.woff2": [fontExt, "font/woff2", 86400],
};

export default {
  fetch(request) {
    if (request.method !== "GET" && request.method !== "HEAD") return new Response("Method not allowed", { status: 405 });
    const { pathname, origin } = new URL(request.url);
    if (pathname === "/index.html") return Response.redirect(origin + "/", 301);
    const file = files[pathname];
    if (!file) return new Response("Not found", { status: 404 });
    const [body, type, age] = file;
    return new Response(request.method === "HEAD" ? null : body, {
      headers: { "content-type": type, "cache-control": `public, max-age=${age}`, "x-content-type-options": "nosniff", "referrer-policy": "strict-origin-when-cross-origin" },
    });
  },
};
