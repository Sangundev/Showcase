// Header + footer dùng chung cho mọi trang. Sửa ở đây là cả index và detail cùng đổi.
(() => {
  const PORTFOLIO_URL = "https://sangundev.github.io/Portfolio/"; // đổi link ở đây nếu khác
  const SPACE_URL = "https://sangundev.github.io/Space/";
  const CV = "https://drive.google.com/file/d/1WUD4j8kGWsU3vVQsD9-5a9gUD-qv0ZTB/view?usp=sharing";

  const HEADER = `
  <nav class="gnav">
    <div class="gnav-in">
      <a href="index.html" class="logo" aria-label="Trang chủ"><img src="assets/system/Logo.svg" alt="Ngoc Sang"></a>
      <ul id="navlinks"></ul>
      <span class="nav-icons">
        <button type="button" class="langtoggle" aria-label="Language"><b data-lang="vi">VI</b><i>/</i><b data-lang="en">EN</b></button>
        <svg class="burger" width="18" height="44" viewBox="0 0 18 44">
          <path d="M2 20h14M2 25h14" fill="none" stroke="currentColor" stroke-width="1.2" />
        </svg>
      </span>
    </div>
  </nav>
  <div class="hero">
    <div class="hero-in">
      <h1 class="hero-name">Case Studies</h1>
      <div class="hero-side">
        <p data-i18n>Khám phá thêm về mình và các dự án khác.</p>
        <div class="hero-links">
          <a href="${CV}" target="_blank" rel="noopener" data-i18n>Xem CV ngay</a>
          <a class="only-m" href="${PORTFOLIO_URL}" data-i18n>Quay về Portfolio</a>
          <a class="only-m" href="${SPACE_URL}" data-i18n>Khám phá Space</a>
        </div>
      </div>
    </div>
  </div>`;

  // Danh sách lĩnh vực thiết kế: thêm/bớt ở đây, footer tự dựng lậi.
  // group: 1 = cột lớn, 2 = cột vừa, 3 = cột 
  // slug phải trùng slug trong SUBNAV_ITEMS (js/list/subnav.js)
  const FIELDS = [
    { name: "Tất Cả", slug: "all", img: "assets/system/All.webp" },
    { name: "Mini app", slug: "mini-app", img: "assets/system/Mobile.webp" },
    { name: "Website", slug: "website", img: "assets/system/Laptop.webp" },
    { name: "Other", slug: "other", img: "assets/system/Other.webp" },
  ];

  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

  const fieldLink = (f) =>
    `<a class="big" href="index.html${f.slug === "all" ? "" : "#" + f.slug}">
      ${f.img ? `<img class="field-img" src="${f.img}" alt="" loading="lazy">` : ""}
      <span${f.slug === "all" ? "" : ' class="notranslate"'}>${esc(f.name)}</span>
    </a>`;

  const FOOTER = `
  <section class="shop">
    <h2 data-i18n>Lĩnh vực</h2>
    <div class="shop-cols">
      <div>
        <div id="field-list" class="fgroups"></div>
      </div>
    </div>
  </section>

  <footer>
    <p class="note" data-i18n>Hình ảnh dự án chỉ mang tính chất minh họa. Nội dung có thể thay đổi.</p>
    <p class="crumbs"><a href="https://sangundev.github.io/Showcase/home">Dự án</a> › Lĩnh vực</p>
    <div class="fcols" id="fcols"></div>
    <p class="legal" data-i18n>Bản quyền © 2026. Dự án minh họa giao diện, không liên kết với Apple.</p>
  </footer>`;

  const put = (id, html) => {
    const el = document.getElementById(id);
    if (el) el.outerHTML = html;
  };
  put("site-header", HEADER);
  put("site-footer", FOOTER);

  // trang chi tiết (có #detail) thì bỏ khối hero
  if (document.getElementById("detail")) document.querySelector(".hero")?.remove();

  const title = document.getElementById("pagetitle");
  if (title) {
    title.closest("header.title")?.remove();
    document.querySelector(".hero-name")?.replaceWith(title);
  }
  if (window.applySiteLang) window.applySiteLang(); // dịch chữ tĩnh vừa chèn vào

  // ---------- Link các cột footer ----------
  const SHOW = "https://sangundev.github.io/Showcase/home";
  const FOOTER_LINKS = {
    "tất cả dự án": SHOW,
    "all projects": SHOW,
    "mini app": SHOW + "/mini-app",
    "website": SHOW + "/website",
    "other": SHOW + "/other",
    "email": "mailto:nguyenngocsang1682@gmail.com",
    "zalo": "https://zalo.me/0374059466",
    "tải cv": CV,
    "download cv": CV,
    "figma": "",   // dán link Figma
    "behance": "", // dán link Behance
  };

  const fcols = document.getElementById("fcols");
  if (fcols) {
    const fixLinks = () =>
      fcols.querySelectorAll("a").forEach((a) => {
        const url = FOOTER_LINKS[a.textContent.trim().toLowerCase()];
        if (!url) return;
        a.href = url;
        if (/zalo\.me|drive\.google|figma\.com|behance\.net/.test(url)) {
          a.target = "_blank";
          a.rel = "noopener";
        }
      });
    // chạy lại mỗi khi file khác đổ link vào footer
    new MutationObserver(fixLinks).observe(fcols, { childList: true, subtree: true });
    fixLinks();
  }

  // ---------- Lĩnh vực theo dữ liệu dự án (F&B, Làm đẹp, Bán lẻ...) ----------
  const onListPage = () => !!document.getElementById("grid");

  // trang danh sách: về tab Tất Cả + lọc đúng lĩnh vực
  function applyField(name, field) {
    state.folder = null;
    state.filters = { "Lĩnh Vực": [name] };
    if (field) state.filters["Hạng Mục"] = [field];
    state.page = 1;
    invalidate();
    if (typeof markSubnav === "function") markSubnav("all");
    resetFilterUI();
    render(true);
    window.scrollTo({ top: 0, behavior: "smooth" }); // lên đầu trang để xem kết quả lọc
  }

  function drawFieldList() {
    const box = document.getElementById("field-list");
    if (!box) return;
    if (typeof enrichProducts === "function") enrichProducts();
    // nhóm ngành chính (industry) -> ngành con (field, tức Hạng Mục)
    const groups = {};
    (window.PRODUCTS || []).forEach((p) => {
      const ind = String(p.industry || "").trim();
      if (!ind) return;
      const g = (groups[ind] ||= { n: 0, subs: new Set() });
      g.n++;  
      const sub = String(p.field || "").trim();
      if (sub) g.subs.add(sub);
    }); 
    const link = (ind, sub, text) =>
      `<a href="index.html?f=${encodeURIComponent(ind)}${sub ? "&h=" + encodeURIComponent(sub) : ""}" data-ind="${esc(ind)}"${sub ? ` data-sub="${esc(sub)}"` : ""}>${esc(text)}</a>`;

    // cùng thứ tự với bộ lọc: A → Z
    const az = (a, b) => a.localeCompare(b, "vi", { numeric: true });

    box.innerHTML = Object.keys(groups)
      .sort(az)
      .map((ind) => {
        const subs = [...groups[ind].subs].sort(az);
        return `<div class="fg"><h5>${link(ind, "", ind)}</h5>${subs.map((s) => link(ind, s, s)).join("")}</div>`;
      })
      .join("");
  }
  document.addEventListener("products:ready", drawFieldList);
  document.addEventListener("products:all", drawFieldList);
  // đổi cỡ màn hình thì dàn lại số cột
  ["(max-width:900px)", "(max-width:600px)"].forEach((q) =>
    matchMedia(q).addEventListener("change", drawFieldList)
  );

  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-ind]");
    if (!a || !onListPage()) return;
    e.preventDefault();
    applyField(a.dataset.ind, a.dataset.sub);
  });

  // mở index.html?f=... từ trang chi tiết
  if (onListPage()) {
    const q = new URLSearchParams(location.search);
    const f = q.get("f");
    if (f) document.addEventListener("products:ready", () => setTimeout(() => applyField(f, q.get("h")), 150));
  }
})();