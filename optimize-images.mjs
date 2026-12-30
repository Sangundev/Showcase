// Chạy ở thư mục gốc dự án:
//   node download-images.mjs --thu   (chỉ liệt kê, không sửa gì)
//   node download-images.mjs         (làm thật)
import { readdir, readFile, writeFile, mkdir, stat, unlink, rename } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const OUT_DIR = "assets/img/Details";  // ảnh tải từ link
const OTHER_DIR = "assets/Other";      // ảnh của data/Other/
const DRY = process.argv.includes("--thu");
const SKIP_DIRS = new Set(["node_modules", ".git"]);
const KEEP = /favicon|apple-touch|og-image|icon-\d/i; // các ảnh cần giữ png

const REMOTE = /https:\/\/i\.ibb\.co\/[^\s"'`()<>\[\]]+\.(?:png|jpe?g|webp)/gi;
const LOCAL = /(?<=["'`(=\s,\]])(?:\.{0,2}\/)*assets\/[^"'`()<>\[\]\n?#]+?\.(?:png|jpe?g)/gi;

const posix = (p) => p.split(path.sep).join("/");
const exists = (p) => stat(p).then(() => true, () => false);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const slug = (s) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d").replace(/Đ/g, "D").replace(/\s+/g, "-");
const decode = (s) => { try { return decodeURIComponent(s); } catch { return s; } };

// gộp link ghép: const IB = "https://host/"; IB + "a.png" hoặc `${IB}a.png`
function expand(code) {
  for (const [, name, url] of code.matchAll(/(?:const|let|var)\s+(\w+)\s*=\s*["'](https?:\/\/[^"'\n]*\/)["']/g)) {
    code = code
      .replace(new RegExp(`\\b${name}\\s*\\+\\s*(["'])([^"'\\n]+\\.(?:png|jpe?g|webp))\\1`, "gi"), (m, q, file) => q + url + file + q)
      .split("${" + name + "}").join(url);
  }
  return code;
}
// ảnh từ host khác ibb chỉ tải khi nằm trong data/
const ANY = /https?:\/\/[^\s"'`()<>\[\]]+\.(?:png|jpe?g|webp)/gi;

async function walk(dir, test) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p, test)));
    else if (test.test(e.name)) out.push(p);
  }
  return out;
}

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
      if (res.status !== 429 && res.status < 500) break;
    } catch (err) {
      last = err;
    }
    await sleep(i * 3000);
  }
  throw last;
}

async function toWebp(input, target) {
  await mkdir(path.dirname(target), { recursive: true });
  const data = await sharp(input, { failOn: "none", limitInputPixels: false })
    .rotate() // giữ đúng chiều ảnh chụp
    .resize({ width: 1920, height: 16383, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 80 })
    .toBuffer();
  await writeFile(target, data); // chỉ ghi khi chuyển thành công
  console.log(`OK    ${Math.round(data.length / 1024)} KB  ${posix(target)}`);
}

const files = await walk(".", /\.(html|css|js|json)$/i);
const originals = new Set(); // png/jpg trong máy đã có bản webp
const made = new Map();
const errors = [];

for (const file of files) {
  if (/^package(-lock)?\.json$/.test(path.basename(file))) continue;
  const original = await readFile(file, "utf8");
  const code = expand(original);
  // css/html tính đường dẫn từ chỗ đặt file, js/json tính từ thư mục gốc
  const base = /\.(css|html)$/i.test(file) ? path.dirname(file) : ".";
  const outDir = posix(file).startsWith("data/Other/") ? OTHER_DIR : OUT_DIR;
  const changes = new Map();

  const remote = posix(file).startsWith("data/") ? ANY : REMOTE;
  for (const url of new Set(code.match(remote) || [])) {
    if (KEEP.test(url)) continue;
    const name = slug(url.split("/").slice(-2).join("-").replace(/\.\w+$/, "")) + ".webp";
    const target = path.join(outDir, name);
    try {
      if (DRY) console.log(`TẢI   ${url} -> ${posix(target)}`);
      else if (!made.has(target) && !(await exists(target))) {
        await toWebp(await download(url), target);
        await sleep(500);
      }
      made.set(target, true);
      changes.set(url, posix(path.relative(base, target)));
    } catch (err) {
      errors.push(`${url} (${err.message})`);
    }
  }

  for (const ref of new Set(code.match(LOCAL) || [])) {
    if (KEEP.test(ref)) continue;
    const clean = decode(ref);
    const source = clean.startsWith("/") ? path.join(".", clean) : path.join(base, clean);
    const target = source.replace(/\.\w+$/, ".webp");
    try {
      if (!(await exists(target))) {
        if (!(await exists(source))) { errors.push(`${ref} (không có file, trong ${posix(file)})`); continue; }
        if (DRY) console.log(`CHUYỂN ${posix(source)}`);
        else await toWebp(await readFile(source), target);
      }
      originals.add(source);
      changes.set(ref, ref.replace(/\.\w+$/, ".webp"));
    } catch (err) {
      errors.push(`${ref} (${err.message})`);
    }
  }

  if (!changes.size) continue;
  let next = code;
  for (const [from, to] of [...changes].sort((a, b) => b[0].length - a[0].length))
    next = next.split(from).join(to);
  if (DRY) console.log(`SỬA   ${posix(file)} (${changes.size} link)`);
  else await writeFile(file, next);
}

// xoá png/jpg đã có bản webp và không file nào còn nhắc tên
if (!DRY) {
  const allSrc = decode((await Promise.all(files.map((f) => readFile(f, "utf8")))).join("\n"));
  const images = (await exists("assets")) ? await walk("assets", /\.(png|jpe?g)$/i) : [];
  for (const img of new Set([...originals, ...images.map((p) => path.normalize(p))])) {
    const name = path.basename(img);
    if (KEEP.test(name) || !(await exists(img))) continue;
    if (!(await exists(img.replace(/\.\w+$/, ".webp")))) continue;
    if (allSrc.includes(name)) { console.log(`GIỮ   ${posix(img)} (còn được nhắc tới)`); continue; }
    await unlink(img);
    console.log(`XOÁ   ${posix(img)}`);
  }
}

// chuyển ảnh nằm trực tiếp trong assets/img vào assets/img/website và sửa đường dẫn
const IMG_DIR = "assets/img";
const WEB = "website";
const loose = (await exists(IMG_DIR))
  ? (await readdir(IMG_DIR, { withFileTypes: true }))
      .filter((e) => e.isFile() && /\.(png|jpe?g|webp|gif|svg|avif)$/i.test(e.name) && !KEEP.test(e.name))
      .map((e) => e.name)
  : [];
const moved = [];
for (const name of loose) {
  const from = path.join(IMG_DIR, name);
  const to = path.join(IMG_DIR, WEB, name);
  if (await exists(to)) { errors.push(`${posix(from)} (đã có file trùng tên trong ${WEB})`); continue; }
  if (DRY) console.log(`DỜI   ${posix(from)} -> ${posix(to)}`);
  else {
    await mkdir(path.dirname(to), { recursive: true });
    await rename(from, to);
  }
  moved.push(name);
}

for (const file of files) {
  if (/^package(-lock)?\.json$/.test(path.basename(file))) continue;
  const code = await readFile(file, "utf8");
  // tên biến trỏ tới assets/img/, ví dụ: const DIR = "assets/img/";
  const vars = [...code.matchAll(/(?:const|let|var)\s+(\w+)\s*=\s*["'](?:\.{0,2}\/)*assets\/img\/["']/g)].map((m) => m[1]);
  let next = code;
  for (const name of moved) {
    for (const n of new Set([name, encodeURI(name)])) {
      next = next.split(`img/${n}`).join(`img/${WEB}/${n}`);
      for (const v of vars) {
        next = next.split("${" + v + "}" + n).join("${" + v + "}" + `${WEB}/${n}`);
        for (const q of [`"`, `'`])
          next = next.replace(
            new RegExp(`\\b${v}(\\s*\\+\\s*)${q}${n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}${q}`, "g"),
            (m, plus) => `${v}${plus}${q}${WEB}/${n}${q}`
          );
      }
    }
  }
  if (next !== code) {
    if (DRY) console.log(`SỬA   ${posix(file)} (đường dẫn ${WEB})`);
    else await writeFile(file, next);
  }
  // báo những chỗ còn nhắc tên ảnh mà script không tự sửa được
  for (const name of moved) {
    const base = name.replace(/\.\w+$/, "");
    const rest = next.split(`${WEB}/${name}`).join("");
    if (rest.includes(base)) console.log(`KIỂM TRA ${posix(file)}: ${name}`);
  }
}

if (errors.length) console.log("\nLỖI (giữ nguyên link):\n  " + [...new Set(errors)].join("\n  "));
console.log(DRY ? "\nChạy thử xong, chưa sửa gì." : "\nXong.");