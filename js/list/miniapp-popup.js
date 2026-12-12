// js/list/miniapp-popup.js
// Bấm vào card Mini app (chưa có detail) -> popup nền trắng.
// Trái: cột ảnh thu nhỏ các Mini app. Phải: ảnh lớn + tên + lĩnh vực.
// ↑ ↓ ← → chuyển ảnh, vuốt trái/phải trên mobile, Esc hoặc bấm ra ngoài để đóng.
// Vào bằng link index.html?p=<slug> (nút back từ trang chi tiết) -> tự mở popup của dự án đó.
(() => {
  // true  = chỉ card chưa có detail mới mở popup (card có detail vẫn sang trang chi tiết)
  // false = mọi card Mini app đều mở popup
  const ONLY_EMPTY_DETAIL = true;

  const css = document.createElement("style");
  css.textContent = `
    html.mp-lock{overflow:hidden}
    .mini-pop{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;
      background:rgba(0,0,0,.5);
      opacity:0}
    .mini-pop.show{opacity:1}
    .mini-pop button{-webkit-tap-highlight-color:transparent}
    .mini-pop button:focus{outline:none}
    .mini-pop button:focus-visible{outline:2px solid #0071e3;outline-offset:2px}

    .mp-card{position:relative;display:flex;width:min(1100px,calc(100vw - 32px));
      height:min(780px,calc(100vh - 48px));background:#fbfbfd;border-radius:28px;overflow:hidden;
      }
    .mini-pop.show .mp-card{transform:none}

    .mp-x{position:absolute;top:14px;right:14px;z-index:2;width:34px;height:34px;border:0;border-radius:50%;
      background:rgba(60,60,67,.62);color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center}
    .mp-x:hover{background:rgba(60,60,67,.85)}

    .mp-side{display:flex;align-items:center;gap:14px;padding:0 0 0 24px;flex:0 0 auto;min-height:0}
    .mp-nav{align-self:center;display:flex;flex-direction:column;gap:10px}
    .mp-nav button{width:34px;height:34px;border:0;border-radius:50%;background:#ececf0;color:#1d1d1f;
      cursor:pointer;display:flex;align-items:center;justify-content:center}
    .mp-nav button:hover{background:#dcdce1}

    .mp-thumbs{display:none;width:88px;max-height:100%;flex-direction:column;gap:8px;
      overflow-y:auto;scrollbar-width:none;padding:0}
    .mp-thumbs::-webkit-scrollbar{display:none}
    .mp-thumbs button{flex:0 0 auto;padding:0;border:2px solid transparent;border-radius:8px;
      background:#fff;cursor:pointer;overflow:hidden;opacity:.62;transition:opacity .15s,border-color .15s}
    .mp-thumbs button:hover{opacity:1}
    .mp-thumbs button.on{opacity:1;border-color:#1d1d1f}
    .mp-thumbs img{display:block;width:100%;height:72px;object-fit:cover;background:#eee}

    .mp-main{flex:1;min-width:0;min-height:0;display:flex;flex-direction:column;align-items:center;
      justify-content:center;gap:16px;padding:56px 44px 32px 28px;box-sizing:border-box}
    .mp-main .mp-img{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;width:100%}
    .mp-main img{max-width:100%;max-height:100%;object-fit:contain;border-radius:12px;
      box-shadow:0 6px 28px rgba(0,0,0,.14);background:#fff;transition:opacity .15s;
      -webkit-user-select:none;user-select:none}
    .mp-main img.swap{opacity:0}
    .mp-info{text-align:center;flex:0 0 auto}
    .mp-info .l{font-size:12px;font-weight:700;color:#c04a00}
    .mp-info .n{font-size:16px;font-weight:600;color:#1d1d1f;margin-top:4px}
    .mp-info .f{font-size:13px;color:#6e6e73;margin-top:4px}
    .mp-info a{display:inline-block;margin-top:10px;font-size:13px;color:#0071e3;text-decoration:none}
    .mp-info a:hover{text-decoration:underline}

    @media (max-width:760px){
      .mp-card{flex-direction:column-reverse;border-radius:22px}
      .mp-side{padding:10px 14px 14px}
      .mp-nav{display:none}
      .mp-thumbs{width:100%;flex-direction:row;overflow-x:auto;overflow-y:hidden}
      .mp-thumbs button{width:72px}
      .mp-thumbs img{height:56px}
      .mp-main{padding:56px 14px 8px}
    }
  `;
  document.head.append(css);

  let box = null;
  let list = [];
  let idx = 0;
  let lastFocus = null;
  let token = 0;

  const isMobile = () => matchMedia("(max-width:760px)").matches;
  const norm = (s) => String(s || "").replace(/\s+/g, " ").trim().toLowerCase();
  // bỏ qua "contact" vì loader tự gắn vào mọi detail
  const hasDetail = (p) =>
    p.detail && Object.keys(p.detail).some((k) => k !== "contact");
  // popup ưu tiên popupImg (ảnh ngang), không có thì dùng ảnh đầu của card
  const imgOf = (p) => p.popupImg || (p.imgs && p.imgs[0]) || p.img || "";
  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  // tìm dự án Mini app theo tên hiện trên card
  function findProduct(card) {
    const text = norm(card.textContent);
    let best = null;
    (window.PRODUCTS || []).forEach((p) => {
      if (p.folder !== "Mobbile" || !p.name) return;
      const n = norm(p.name);
      if (text.includes(n) && (!best || n.length > norm(best.name).length)) best = p;
    });
    return best;
  }

  function centerThumb(b, smooth) {
    const wrap = b.parentElement;
    if (isMobile()) {
      wrap.scrollTo({ left: b.offsetLeft - (wrap.clientWidth - b.offsetWidth) / 2, behavior: smooth ? "smooth" : "auto" });
    } else {
      wrap.scrollTo({ top: b.offsetTop - (wrap.clientHeight - b.offsetHeight) / 2, behavior: smooth ? "smooth" : "auto" });
    }
  }

  function renderInfo(p) {
    const info = box.querySelector(".mp-info");
    const link = hasDetail(p) && window.projectSlug
      ? `<a href="detail.html?p=${encodeURIComponent(window.projectSlug(p))}">Xem chi tiết →</a>`
      : "";
    info.innerHTML =
      `<div class="l">${esc(p.label)}</div>` +
      `<div class="n">${esc(p.name)}</div>` +
      `<div class="f">${esc(p.field)}</div>` + link;
  }

  function show(first) {
    const p = list[idx];
    const big = box.querySelector(".mp-img img");
    const my = ++token;
    const src = imgOf(p);

    if (first) {
      big.src = src;
      big.alt = p.name || "";
    } else {
      big.classList.add("swap");
      const pre = new Image();
      const apply = () => {
        if (my !== token || !box) return;
        big.src = src;
        big.alt = p.name || "";
        big.classList.remove("swap");
      };
      pre.onload = pre.onerror = apply;
      pre.src = src;
    }
    renderInfo(p);

    box.querySelectorAll(".mp-thumbs button").forEach((b, i) => {
      const on = i === idx;
      b.classList.toggle("on", on);
      if (on) centerThumb(b, !first);
    });
  }

  function step(d) {
    idx = (idx + d + list.length) % list.length;
    show();
  }

  function onKey(e) {
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); step(-1); }
    else if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); step(1); }
  }

  function close() {
    if (!box) return;
    const el = box;
    box = null;
    token++;
    el.classList.remove("show");
    document.documentElement.classList.remove("mp-lock");
    document.removeEventListener("keydown", onKey);
    setTimeout(() => el.remove(), 250);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  const chev = (d) =>
    `<svg width="14" height="14" viewBox="0 0 14 14"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  function open(p) {
    if (box) close();
    lastFocus = document.activeElement;
    list = (window.PRODUCTS || []).filter((x) => x.folder === "Mobbile");
    idx = Math.max(0, list.indexOf(p));

    box = document.createElement("div");
    box.className = "mini-pop";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", p.name || "Mini app");
    box.innerHTML = `
      <div class="mp-card">
        <button class="mp-x" type="button" aria-label="Đóng">
          <svg width="14" height="14" viewBox="0 0 14 14"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>
        </button>
        <div class="mp-side">
          <div class="mp-nav">
            <button class="pv" type="button" aria-label="Ảnh trước">${chev("M2 9l5-5 5 5")}</button>
            <button class="nx" type="button" aria-label="Ảnh sau">${chev("M2 5l5 5 5-5")}</button>
          </div>
          <div class="mp-thumbs">
            ${list
              .map(
                (x, i) =>
                  `<button type="button" data-i="${i}" aria-label="${esc(x.name)}"><img src="${esc(imgOf(x))}" alt="" loading="lazy" draggable="false"></button>`,
              )
              .join("")}
          </div>
        </div>
        <div class="mp-main">
          <div class="mp-img"><img alt="" draggable="false"></div>
          <div class="mp-info"></div>
        </div>
      </div>`;
    document.body.append(box);
    document.documentElement.classList.add("mp-lock");
    show(true);

    box.addEventListener("click", (e) => {
      const t = e.target.closest(".mp-thumbs button");
      if (t) { idx = +t.dataset.i; show(); return; }
      if (e.target.closest(".pv")) return step(-1);
      if (e.target.closest(".nx")) return step(1);
      if (e.target.closest(".mp-x") || e.target === box) close();
    });

    let sx = null;
    const main = box.querySelector(".mp-main");
    main.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
    main.addEventListener("touchend", (e) => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx;
      sx = null;
      if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
    }, { passive: true });

    document.addEventListener("keydown", onKey);
    requestAnimationFrame(() => box && box.classList.add("show"));
  }

  // ---- mở thẳng popup khi vào bằng link index.html?p=<slug> (nút back từ trang chi tiết) ----
  const takeOpenKey = () => {
    try {
      const [k, t] = (sessionStorage.getItem("openProject") || "").split("|");
      return k && Date.now() - Number(t) < 30000 ? k : null;
    } catch (e) { return null; }
  };
  const wantKey = new URLSearchParams(location.search).get("p") || takeOpenKey();
  let autoDone = false;
  const autoOpen = () => {
    if (autoDone || !wantKey || !window.projectSlug) return;
    const p = (window.PRODUCTS || []).find(
      (x) => x.folder === "Mobbile" && window.projectSlug(x) === wantKey
    );
    if (!p) return; // dữ liệu chưa nạp xong, đợi sự kiện products:ready / products:all
    autoDone = true;
    if (ONLY_EMPTY_DETAIL && hasDetail(p)) return; // có detail thì không mở popup
    open(p);
    try { sessionStorage.removeItem("openProject"); } catch (e) {}
    // xóa ?p= khỏi thanh địa chỉ để bấm refresh không mở lại, giữ nguyên #tab
    history.replaceState(null, "", location.pathname + location.hash);
  };
  autoOpen();
  document.addEventListener("products:ready", autoOpen);
  document.addEventListener("products:all", autoOpen);

  // bắt click ở giai đoạn capture để open-detail.js không chuyển trang
  document.addEventListener(
    "click",
    (e) => {
      if (box) return;
      const card = e.target.closest(".card");
      if (!card) return;
      const p = findProduct(card);
      if (!p) return;
      if (ONLY_EMPTY_DETAIL && hasDetail(p)) return; // có detail thì để open-detail.js xử lý
      e.preventDefault();
      e.stopImmediatePropagation();
      open(p);
    },
    true,
  );
})();