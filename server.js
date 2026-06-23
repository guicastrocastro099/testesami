import { extname, join, normalize } from "node:path";

const root = process.cwd();
const port = Number(process.env.PORT || 3000);

const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon"
};

function resolvePath(pathname) {
  const cleaned = pathname === "/" ? "/index.html" : pathname;
  const decoded = decodeURIComponent(cleaned);
  const normalized = normalize(decoded).replace(/^(\.\.[/\\])+/, "");
  return join(root, normalized);
}

function contentType(pathname) {
  return mimeTypes[extname(pathname).toLowerCase()] || "text/plain; charset=utf-8";
}

Bun.serve({
  port,
  async fetch(request) {
    const url = new URL(request.url);
    const filePath = resolvePath(url.pathname);
    const file = Bun.file(filePath);

    if (!(await file.exists())) {
      const fallback = Bun.file(join(root, "index.html"));
      return new Response(fallback, {
        headers: {
          "Content-Type": mimeTypes[".html"]
        },
        status: 200
      });
    }

    return new Response(file, {
      headers: {
        "Content-Type": contentType(filePath),
        "Cache-Control": "no-store"
      }
    });
  }
});

console.log(`Servidor local ativo em http://localhost:${port}`);
