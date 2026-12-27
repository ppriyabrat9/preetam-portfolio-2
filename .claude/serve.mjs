// Tiny static server for local preview: node .claude/serve.mjs
import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", process.argv[2] || "."), PORT = +(process.argv[3] || 4173);
const T = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".mjs": "text/javascript", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".mp4": "video/mp4", ".woff2": "font/woff2", ".pdf": "application/pdf" };
http.createServer((q, s) => {
  let p = path.normalize(path.join(ROOT, decodeURIComponent(new URL(q.url, "http://x").pathname)));
  if (!p.startsWith(ROOT)) { s.writeHead(403).end(); return; }
  if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, "index.html");
  if (!fs.existsSync(p)) { s.writeHead(404).end("Not found"); return; }
  s.writeHead(200, { "Content-Type": T[path.extname(p)] || "application/octet-stream", "Cache-Control": "no-store" }); fs.createReadStream(p).pipe(s);
}).listen(PORT, "127.0.0.1", () => console.log("http://localhost:" + PORT));
