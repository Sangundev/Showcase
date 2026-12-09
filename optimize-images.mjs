import { readdir, readFile, writeFile, mkdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const OUT_DIR = "assets/img/Details";
const OTHER_DIR = "assets/Other"; // ảnh của data/Other/ lưu riêng ở đây
const MAX_W = 1600;   // bề rộng tối đa
const QUALITY = 78;   // chữ mờ thì tăng lên 82
const RE = /https:\/\/i\.ibb\.co\/[^\s"'`)]+\.(?:png|jpe?g|webp)/gi;

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (p.endsWith(".js")) out.push(p);
  }
  return out;
}

const exists = (p) => stat(p).then(() => true, () => false);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// tải có thử lại: ibb hay trả 500/503/504 khi bị gọi dồn dập
async function download(url, tries = 6) {
  let last;
  for (let i = 1; i <= tries; i++) {
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": "Mozilla/5.0", Referer: "https://ibb.co/" },
        signal: AbortSignal.timeout(60000),
      });
      if (res.ok) return Buffer.from(await res.arrayBuffer());
      last = new Error(res.status);
      if (res.status !== 429 && res.status < 500) break; // 404... thử lại vô ích
    } catch (err) {
      last = err;
    }
    await sleep(i * 3000);
  }
  throw last;
}

await mkdir(OUT_DIR, { recursive: true });
await mkdir(OTHER_DIR, { recursive: true });
const files = await walk("data");
const done = new Map(); // "thư mục|url" -> đường dẫn local

for (const file of files) {
  // file trong data/Other/ -> assets/Other/, còn lại -> assets/img/
  const isOther = file.split(path.sep).includes("Other");
  const outDir = isOther ? OTHER_DIR : OUT_DIR;

  let code = await readFile(file, "utf8");
  const urls = [...new Set(code.match(RE) || [])];
  for (const url of urls) {
    const key = outDir + "|" + url;
    if (!done.has(key)) {
      const name = url.split("/").slice(-2).join("-").replace(/\.\w+$/, "") + ".webp";
      const local = `${outDir}/${name}`;
      try {
        if (!(await exists(local))) {
          const buf = await download(url);
          await sharp(buf, { failOn: "none", limitInputPixels: false })
            .resize({ width: MAX_W, withoutEnlargement: true })
            .webp({ quality: QUALITY })
            .toFile(local);
          await sleep(500); // nghỉ một chút để ibb không chặn
          const kb = Math.round((await stat(local)).size / 1024);
          console.log(`OK  ${kb} KB  ${local}`);
        }
        done.set(key, local);
      } catch (err) {
        console.warn(`LỖI ${url} (${err.message}), giữ link cũ`);
        continue;
      }
    }
    code = code.split(url).join(done.get(key));
  }
  await writeFile(file, code);
}
console.log("Xong. Đã thay link trong data/ bằng ảnh local.");