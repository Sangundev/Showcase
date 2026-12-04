// tools/split-other.mjs
// Chạy ở gốc project:  node tools/split-other.mjs
// Đọc data/Other/gallery-links.js -> ghi data/Other/<Loại>/1.js
// CHẠY TRƯỚC optimize-images.mjs (sau đó mọi ảnh đều thành .webp nên không còn tách theo đuôi được).
import fs from "node:fs/promises";
import path from "node:path";

const SRC = "data/Other/gallery-links.js";
const raw = await fs.readFile(SRC, "utf8");
const links = raw.match(/https?:\/\/[^\s`'"]+/g) || [];
console.log(`Tìm thấy ${links.length} link`);

const groups = { Banner: [], Social: [], Catalogue: [] };
for (const url of links) {
  const file = decodeURIComponent(url.split("/").pop());
  if (/mockup/i.test(file)) groups.Catalogue.push(url);
  else if (/\.webp$/i.test(file)) groups.Social.push(url);
  else groups.Banner.push(url);
}

const FIELD = { Banner: "Khác", Social: "Quảng cáo", Catalogue: "Khác" };

for (const [type, urls] of Object.entries(groups)) {
  if (!urls.length) continue;
  const dir = path.join("data/Other", type);
  await fs.mkdir(dir, { recursive: true });
  const body =
    `// data/Other/${type}/1.js\n` +
    `// Mỗi dòng một link. Ghi lĩnh vực: link | Tên lĩnh vực\n` +
    `addOther(\`\n${urls.join("\n")}\n\`, { field: "${FIELD[type]}" });\n`;
  await fs.writeFile(path.join(dir, "1.js"), body);
  console.log(`${type}: ${urls.length} ảnh -> ${dir}/1.js`);
}