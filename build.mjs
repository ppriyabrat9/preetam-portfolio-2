/* =========================================================
   Turns this folder into the version that goes online: dist/
   Run it with:  node build.mjs
   It needs nothing installed. Netlify runs it by itself on every push.

   1  joins the scripts and styles, so a visitor makes few requests
   2  adds plainer values next to the newest CSS, for older browsers
   3  copies only the files the page really uses
   4  stops with an error if anything the page needs is missing
   ========================================================= */
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

const OUT = "dist", read = f => fs.readFileSync(f, "utf8"), kb = n => Math.round(n / 1024) + " KB";
const stamp = s => createHash("sha256").update(s).digest("hex").slice(0, 10);
const put = (f, s) => { fs.mkdirSync(path.dirname(path.join(OUT, f)), { recursive: true }); fs.writeFileSync(path.join(OUT, f), s); };

/* start clean, but only ever clear a folder this script made */
if (fs.existsSync(OUT)) { if (!fs.existsSync(path.join(OUT, ".made-by-build"))) throw new Error("dist/ exists and was not made by this script. Move it away first."); fs.rmSync(OUT, { recursive: true }); }
put(".made-by-build", "");

/* ---------- styles ---------- */
const modern = decl => {
  const out = [], i = decl.indexOf(":"), prop = decl.slice(0, i).trim(), val = decl.slice(i + 1).trim();
  if (i < 0 || prop.startsWith("--")) return decl;
  if (/\d(svh|dvh|lvh)\b/.test(val)) out.push(`${prop}:${val.replace(/(\d)(?:svh|dvh|lvh)\b/g, "$1vh")}`);
  if (val.includes("color-mix(")) out.push(`${prop}:${val.replace(/color-mix\(in srgb,\s*((?:var\([^)]*\))|#[0-9a-f]+)(?:[^()]|\([^()]*(?:\([^()]*\))?[^()]*\))*\)/gi, "$1")}`);
  if (prop === "inset") { const v = val.replace("!important", "").trim().split(/\s+(?![^(]*\))/), im = val.includes("!important") ? "!important" : ""; out.push(...["top", "right", "bottom", "left"].map((p, k) => `${p}:${[v[0], v[1] ?? v[0], v[2] ?? v[0], v[3] ?? v[1] ?? v[0]][k]}${im}`)); }
  return [...out, decl].join(";");
};
const css = s => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s*\n\s*/g, "").replace(/\{([^{}]*)\}/g, (_, b) => "{" + b.split(/;(?![^(]*\))/).filter(d => d.trim()).map(modern).join(";") + "}");

/* ---------- the page ---------- */
let html = read("index.html").replace(/<!--(?!\[)[\s\S]*?-->\n?/g, "");
const sheets = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)">\n?/g)], scripts = [...html.matchAll(/<script src="([^"]+)"><\/script>\n?/g)].filter(m => m[1] !== "site/tier.js");
const style = css(sheets.map(m => read(m[1]).replace(/url\((?!data:|["']?#|["']?data:)["']?([^)"']+)["']?\)/g, (_, u) => `url(../${path.posix.join(path.posix.dirname(m[1]), u)})`)).join("\n"));
const bare = s => s.replace(/^\s*\/\*[\s\S]*?\*\/[ \t]*$/gm, "").replace(/^\s*\n/gm, "");
const core = scripts.map(m => bare(read(m[1]))).join("\n;\n"), gl = ["vendor/three.min.js", "site/land.js", "site/gl.js", "site/scenes.js", "site/compactor.js"].map(f => bare(read(f))).join("\n;\n");
const fCss = `a/page.${stamp(style)}.css`, fJs = `a/page.${stamp(core)}.js`, fGl = `a/scenes.${stamp(gl)}.js`; put(fCss, style); put(fJs, core); put(fGl, gl);
sheets.forEach((m, i) => { html = html.replace(m[0], i ? "" : `<link rel="stylesheet" href="${fCss}">\n<link rel="preload" href="${fJs}" as="script">\n`); });
scripts.forEach((m, i) => { html = html.replace(m[0], i ? "" : `<script>window.GL_FILES=["${fGl}"]</script>\n<script src="${fJs}"></script>\n`); });
html = html.replace('<script src="site/tier.js"></script>', () => `<script>${bare(read("site/tier.js")).replace(/^\s+/gm, "")}</script>`); put("index.html", html);

/* ---------- the articles: their fonts become files of their own ---------- */
let art = read("assets/site.css"), k = 0; art = art.replace(/url\(data:font\/woff2;base64,([^)]+)\)/g, (_, b) => { const d = Buffer.from(b, "base64"), f = `a/font-${++k}.${stamp(d)}.woff2`; put(f, d); return `url(${path.posix.basename(f)})`; });
art = css(art); const fArt = `a/article.${stamp(art)}.css`; put(fArt, art);
for (const f of fs.readdirSync("writing").filter(f => f.endsWith(".html"))) put(`writing/${f}`, read(`writing/${f}`).replace(/<!--(?!\[)[\s\S]*?-->\n?/g, "").replace("../assets/site.css", `../${fArt}`).replaceAll("/#notes", "/#writing"));

/* ---------- pictures, video, documents ---------- */
const all = [html, style, core, gl].join("\n"), want = new Set([...all.matchAll(/(?:assets|site)\/[\w./-]+\.(?:webp|png|jpe?g|svg|woff2|mp4|pdf|docx|xlsx)/g)].map(m => m[0]));
/* the page asks for these by a name it puts together, so take every file of the kind */
const take = (dir, ok = () => true) => fs.readdirSync(dir).filter(f => fs.statSync(path.join(dir, f)).isFile() && ok(f)).forEach(f => want.add(`${dir}/${f}`));
take("site/jr"); take("site/img/t"); take("assets/tools", f => /\.(svg|webp)$/.test(f));
/* pictures named .png or .jpg in the content are shown as .webp */
const swap = f => { const w = f.replace(/\.(png|jpg)$/, ".webp"); return fs.existsSync(w) ? w : f; };
let bytes = 0; const missing = []; for (const f of new Set([...want].map(swap))) { if (!fs.existsSync(f)) { missing.push(f); continue; } const d = fs.readFileSync(f); bytes += d.length; put(f, d); }
if (missing.length) { console.error("Missing files:\n  " + missing.join("\n  ")); process.exit(1); }
console.log(`Built dist/  page ${kb(html.length)}, styles ${kb(style.length)}, script ${kb(core.length)}, 3D (loaded later) ${kb(gl.length)}, ${want.size} other files ${kb(bytes)}`);
