// js/list/other-popup.js
// Bấm vào ảnh ở mục Other -> popup nền trắng giống popup Duo.
// Bên trái: cột ảnh thu nhỏ của cùng thể loại (Banner / Social / Catalogue). Bên phải: ảnh lớn.
// ⌃ ⌄ hoặc phím ↑ ↓ ← → chuyển ảnh, vuốt trái/phải trên mobile, Esc hoặc bấm ra ngoài để đóng.
(() => {
  const css = document.createElement("style");
  css.textContent = `
    .card[data-other]{cursor:zoom-in}
    html.op-lock{overflow:hidden}

    .other-pop{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;
      background:rgba(0,0,0,.5);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);
      opacity:0;transition:opacity .25s}
    .other-pop.show{opacity:1}
    .other-pop button{-webkit-tap-highlight-color:transparent}
    .other-pop button:focus{outline:none}
    .other-pop button:focus-visible{outline:2px solid #0071e3;outline-offset:2px}

    .op-card{position:relative;display:flex;width:min(1100px,calc(100vw - 32px));
      height:min(780px,calc(100vh - 48px));background:#fbfbfd;border-radius:28px;overflow:hidden;
      transform:scale(.97);transition:transform .25s}
    .other-pop.show .op-card{transform:none}

    .op-x{position:absolute;top:14px;right:14px;z-index:2;width:34px;height:34px;border:0;border-radius:50%;
      background:rgba(60,60,67,.62);color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center}
    .op-x:hover{background:rgba(60,60,67,.85)}

    .op-side{display:flex;align-items:center;gap:14px;padding:0 0 0 36px;flex:0 0 auto;min-height:0}
    .op-nav{align-self:center;display:flex;flex-direction:column;gap:10px}
    .op-nav button{width:34px;height:34px;border:0;border-radius:50%;background:#ececf0;color:#1d1d1f;
      cursor:pointer;display:flex;align-items:center;justify-content:center}
    .op-nav button:hover{background:#dcdce1}

    /* mỗi ô 76px (ảnh 72 + viền 4), khoảng cách 8px.
       Chiều cao cột do fitThumbs() đặt = n ảnh x 84 - 8 (tối đa 6 ảnh) nên không bao giờ cắt nửa ảnh. */
    .op-thumbs{position:relative;width:88px;height:496px;
      display:flex;flex-direction:column;gap:8px;overflow-y:auto;scrollbar-width:none;padding:0;
      scroll-snap-type:y mandatory}
    .op-thumbs::-webkit-scrollbar{display:none}
    .op-thumbs button{flex:0 0 auto;padding:0;border:2px solid transparent;border-radius:8px;
      background:#fff;cursor:pointer;overflow:hidden;opacity:.62;transition:opacity .15s,border-color .15s;
      scroll-snap-align:start}
    .op-thumbs button:hover{opacity:1}
    .op-thumbs button.on{opacity:1;border-color:#1d1d1f}
    .op-thumbs img{display:block;width:100%;height:72px;object-fit:cover;background:#eee}

    .op-main{flex:1;min-width:0;min-height:0;display:flex;align-items:center;justify-content:center;
      padding:56px 44px 44px 28px;box-sizing:border-box}
    .op-main img{max-width:100%;max-height:100%;object-fit:contain;border-radius:12px;
      box-shadow:0 6px 28px rgba(0,0,0,.14);background:#fff;transition:opacity .15s;
      -webkit-user-select:none;user-select:none}
    .op-main img.swap{opacity:0}

    @media (max-width:760px){
      .op-card{flex-direction:column-reverse;border-radius:22px}
      .op-side{padding:10px 14px 14px}
      .op-nav{display:none}
      .op-thumbs{width:100%;height:auto;flex-direction:row;overflow-x:auto;overflow-y:hidden;scroll-snap-type:none}
      .op-thumbs button{width:72px}
      .op-thumbs img{height:56px;object-fit:cover}
      .op-main{padding:56px 14px 8px}
    }
  `;
  document.head.append(css);

  const STEP = 84;   // 76px (1 ô) + 8px (khoảng cách)
  const MAX_SHOW = 6; // số ảnh hiện cùng lúc ở cột trái

  let box = null;
  let list = [];
  let idx = 0;
  let lastFocus = null;
  let token = 0; // đánh dấu lần đổi ảnh mới nhất, bỏ qua ảnh về trễ

  const isMobile = () => matchMedia("(max-width:760px)").matches;

  // ảnh cùng thể loại (sub) với ảnh được bấm
  const sameType = (p) =>
    (window.PRODUCTS || []).filter((x) => x.folder === "Other" && x.sub === p.sub);

  // đưa ảnh đang chọn vào giữa cột, luôn cuộn theo bội số ảnh nên không bao giờ bị cắt nửa ảnh
  function centerThumb(b, smooth) {
    const wrap = b.parentElement;
    const opts = { behavior: smooth ? "smooth" : "auto" };
    if (isMobile()) {
      opts.left = b.offsetLeft - (wrap.clientWidth - b.offsetWidth) / 2;
    } else {
      const n = Math.max(1, Math.round((wrap.clientHeight + 8) / STEP)); // số ảnh đang hiện
      const row = Math.min(Math.max(0, idx - Math.floor(n / 2)), Math.max(0, list.length - n));
      opts.top = row * STEP;
    }
    wrap.scrollTo(opts);
  }

  // chọn số ảnh hiện cùng lúc (tối đa 6) sao cho cột vừa khung, cao đúng n ảnh
  function fitThumbs() {
    if (!box) return;
    const wrap = box.querySelector(".op-thumbs");
    if (isMobile()) {
      wrap.style.height = "";
      return;
    }
    const room = box.querySelector(".op-card").clientHeight - 60;
    const n = Math.max(1, Math.min(MAX_SHOW, Math.floor((room + 8) / STEP)));
    wrap.style.height = n * STEP - 8 + "px";
  }

  function onResize() {
    fitThumbs();
    const b = box && box.querySelectorAll(".op-thumbs button")[idx];
    if (b) centerThumb(b, false);
  }

  function show(first) {
    const p = list[idx];
    const big = box.querySelector(".op-main img");
    const my = ++token;

    if (first) {
      big.src = p.img;
      big.alt = p.sub || "";
    } else {
      // tải ảnh mới xong mới đổi, tránh chớp trắng
      big.classList.add("swap");
      const pre = new Image();
      const apply = () => {
        if (my !== token || !box) return;
        big.src = p.img;
        big.alt = p.sub || "";
        big.classList.remove("swap");
      };
      pre.onload = pre.onerror = apply;
      pre.src = p.img;
    }

    box.querySelectorAll(".op-thumbs button").forEach((b, i) => {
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
    document.documentElement.classList.remove("op-lock");
    document.removeEventListener("keydown", onKey);
    window.removeEventListener("resize", onResize);
    setTimeout(() => el.remove(), 250);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  const chev = (d) =>
    `<svg width="14" height="14" viewBox="0 0 14 14"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  function open(p) {
    if (box) close();
    lastFocus = document.activeElement;
    list = sameType(p);
    idx = Math.max(0, list.indexOf(p));

    box = document.createElement("div");
    box.className = "other-pop";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", p.sub || "Other");
    box.innerHTML = `
      <div class="op-card">
        <button class="op-x" type="button" aria-label="Đóng">
          <svg width="14" height="14" viewBox="0 0 14 14"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>
        </button>
        <div class="op-side">
          <div class="op-nav">
            <button class="pv" type="button" aria-label="Ảnh trước">${chev("M2 9l5-5 5 5")}</button>
            <button class="nx" type="button" aria-label="Ảnh sau">${chev("M2 5l5 5 5-5")}</button>
          </div>
          <div class="op-thumbs">
            ${list
              .map(
                (x, i) =>
                  `<button type="button" data-i="${i}" aria-label="Ảnh ${i + 1}"><img src="${x.img}" alt="" loading="lazy" draggable="false"></button>`,
              )
              .join("")}
          </div>
        </div>
        <div class="op-main"><img alt="" draggable="false"></div>
      </div>`;
    document.body.append(box);
    document.documentElement.classList.add("op-lock");
    fitThumbs();
    window.addEventListener("resize", onResize);
    show(true);

    box.addEventListener("click", (e) => {
      const t = e.target.closest(".op-thumbs button");
      if (t) { idx = +t.dataset.i; show(); return; }
      if (e.target.closest(".pv")) return step(-1);
      if (e.target.closest(".nx")) return step(1);
      if (e.target.closest(".op-x") || e.target === box) close();
    });

    // vuốt trái/phải trên ảnh lớn (mobile)
    let sx = null;
    const main = box.querySelector(".op-main");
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

  // bắt click ở giai đoạn capture để open-detail.js không chuyển sang trang chi tiết
  document.addEventListener(
    "click",
    (e) => {
      const card = e.target.closest(".card[data-other]");
      if (!card) return;
      const p = window.PRODUCTS[+card.dataset.other];
      if (!p) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      open(p);
    },
    true,
  );
})();