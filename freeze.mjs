#!/usr/bin/env node
// The six boards: missaquarius.org's front page exactly as it was served on 2026-12-25, held still. page/*.gz are the bytes the live site sent (packed, so search never lists them).
// Its scripts, visit counter and links are taken out, its theme is fixed, and nothing else changes.   node freeze.mjs -> *.html + canvas.json
// A dated record: the live page is the source, and it is not redrawn when that page moves on.
import { createRequire } from "node:module"; import fs from "node:fs"; import { gunzipSync } from "node:zlib"; import os from "node:os"; import path from "node:path"; import { fileURLToPath, pathToFileURL } from "node:url";
const HERE = path.dirname(fileURLToPath(import.meta.url)), LH = path.join(os.homedir(), ".local/lib/node_modules/lighthouse"), puppeteer = createRequire(path.join(LH, "package.json"))("puppeteer-core");
const HIDE = ["googlebot", "bingbot", "slurp", "yandex"].map((c) => `<meta name="${c}" content="noindex,nofollow">`).join("");
const boards = [["Phone", "en", "light", 390, "On a phone"], ["PhoneKm", "km", "light", 390, "On a phone, Khmer"], ["PhoneDark", "en", "dark", 390, "On a phone, dark"], ["Wide", "en", "light", 1280, "On a computer"], ["WideKm", "km", "light", 1280, "On a computer, Khmer"], ["WideDark", "en", "dark", 1280, "On a computer, dark"]];
const once = (s, a, b) => { if (!a.test(s)) throw new Error("the live page no longer has " + a); return s.replace(a, b); };
const text = (s) => s.replace(/<(script|style|title)\b[\s\S]*?<\/\1>/g, "").replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const out = []; let x = 0; const br = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true });
try {
  for (const [name, lang, theme, w, title] of boards) {
    const live = gunzipSync(fs.readFileSync(path.join(HERE, `page/live-${lang}.html.gz`))).toString("utf8");
    let s = live.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "").replace(/<!--[\s\S]*?-->/g, "").replace(/<link\s[^>]*?rel="(canonical|alternate|manifest|icon|apple-touch-icon)"[^>]*>/g, "").replace(/<meta\s+(property|name)="(og|twitter|apple-mobile)[^>]*>/g, "");
    s = once(s, /<html lang="(\w+)"/, `<html lang="$1" data-theme="${theme}"`); s = once(s, /width=device-width/, `width=${w}`); s = once(s, /<title>/, HIDE + "<title>");
    s = s.replace(/(<a\b[^>]*?)\shref="[^"]*"/g, "$1").replace(/[ \t]+$/gm, "").replace(/\n\s*\n+/g, "\n");
    if (/analytics|<script|<audio|<img|\bsrc=|url\(|<link\b/.test(s)) throw new Error(name + ": something live is left in: " + s.match(/analytics|<script|<audio|<img|\bsrc=|url\(|<link\b.{0,80}/)[0]);
    if (text(s) !== text(live)) throw new Error(name + ": the words changed");
    fs.writeFileSync(path.join(HERE, name + ".html"), s);
    const pg = await br.newPage(); await pg.setViewport({ width: w, height: 900 }); await pg.goto(pathToFileURL(path.join(HERE, name + ".html")).href, { waitUntil: "load" }); await pg.evaluate(() => document.fonts.ready.then(() => 0));
    const h = await pg.evaluate(() => Math.ceil(document.body.getBoundingClientRect().height)); await pg.close();
    out.push({ file: name + ".html", title, x, y: 0, w, h, page: "front" }); x += w + 90;
  }
} finally { await br.close(); }
fs.writeFileSync(path.join(HERE, "canvas.json"), JSON.stringify({ pages: [{ id: "front", name: "missaquarius.org" }], artboards: out }, null, 1) + "\n"); console.log(out.map((b) => `${b.file} ${b.w}x${b.h}`).join("\n"));
