/* Slider trên ảnh nền. Dùng cho khối:
   { type: "image", src: <ảnh nền>, alt: "slider:<tên>", slides: [{ src, alt }] } */
(function () {
  var SPEED = 70; // px mỗi giây, tăng để cuộn nhanh hơn
  var css =
    ".bgs{position:relative;width:100%;overflow:hidden}" +
    ".bgs>img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover}" +
    ".bgs-view{position:absolute;left:17%;right:17%;top:14%;bottom:0;overflow-y:auto;background:#fff;scrollbar-width:none;box-shadow:0 12px 40px rgba(0,0,0,.35)}" +
    ".bgs-view::-webkit-scrollbar{display:none}" +
    ".bgs .bgs-view img{display:block;width:100%;height:auto;max-width:none;max-height:none;margin:0;border-radius:0}" +
    ".bgs button{position:absolute;border:0;cursor:pointer;background:rgba(255,255,255,.85);color:#111}" +
    ".bgs .bgs-nav{top:50%;width:36px;height:36px;border-radius:50%;font-size:20px}" +
    ".bgs-prev{left:3%}.bgs-next{right:3%}" +
    ".bgs-name{position:absolute;left:0;right:0;top:3%;text-align:center;color:#fff;font-size:13px}" +
    ".bgs-dots{position:absolute;left:0;right:0;top:9%;display:flex;justify-content:center;gap:6px}" +
    ".bgs .bgs-dot{position:static;width:7px;height:7px;padding:0;border-radius:7px;opacity:.45}" +
    ".bgs .bgs-dot[aria-current=true]{width:20px;opacity:1;background:#fff}" +
    "@media(max-width:600px){.bgs-view{left:11%;right:11%;top:18%}.bgs .bgs-nav{width:28px;height:28px}.bgs-prev{left:1%}.bgs-next{right:1%}.bgs-dots{gap:3px}}";

  // nhận ảnh nền theo alt hoặc theo tên file (kể cả khi trang đổi alt, dùng data-src hay proxy ảnh)
  function findBlock(img) {
    var src = img.getAttribute("src") || img.getAttribute("data-src") || "";
    try { src = decodeURIComponent(src); } catch (e) {}
    var found;
    (window.PRODUCTS || []).forEach(function (p) {
      ((p.detail && p.detail.sections) || []).forEach(function (s) {
        (s.blocks || []).forEach(function (b) {
          if (!b.slides || !b.src) return;
          var key = b.src.split("/").slice(-2).join("/").replace(/\.\w+$/, "");
          if (img.getAttribute("alt") === b.alt || src.indexOf(key) > -1) found = b;
        });
      });
    });
    return found;
  }

  function el(tag, cls, parent) {
    var e = document.createElement(tag);
    e.className = cls;
    parent.appendChild(e);
    return e;
  }

  function build(bg) {
    if (bg.closest(".bgs")) return;
    var block = findBlock(bg);
    if (!block) return;
    var box = document.createElement("div");
    box.className = "bgs";
    box.tabIndex = 0;
    bg.parentNode.insertBefore(box, bg);
    box.appendChild(bg);
    var view = el("div", "bgs-view", box);
    var shot = el("img", "", view);
    shot.draggable = false;
    var name = el("div", "bgs-name", box);
    var n = block.slides.length, cur = 0, pos = 0, last = 0, wait = 0, holdUntil = 0;
    var hover = false, visible = false;
    var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var dotsBox = el("div", "bgs-dots", box);
    var dots = block.slides.map(function (s, k) {
      var d = el("button", "bgs-dot", dotsBox);
      d.type = "button";
      d.setAttribute("aria-label", s.alt || "Ảnh " + (k + 1));
      d.onclick = function (e) { e.stopPropagation(); go(k); };
      return d;
    });
    function go(k) {
      cur = (k + n) % n;
      var s = block.slides[cur];
      shot.src = s.src;
      shot.alt = s.alt || "";
      name.textContent = (s.alt || "") + " · " + (cur + 1) + "/" + n;
      view.scrollTop = pos = wait = 0;
      dots.forEach(function (d, j) { d.setAttribute("aria-current", j === cur); });
      new Image().src = block.slides[(cur + 1) % n].src; // tải trước ảnh kế
    }
    [["bgs-prev", "‹", -1, "Trang trước"], ["bgs-next", "›", 1, "Trang sau"]].forEach(function (c) {
      var b = el("button", "bgs-nav " + c[0], box);
      b.type = "button";
      b.textContent = c[1];
      b.setAttribute("aria-label", c[3]);
      b.onclick = function (e) { e.stopPropagation(); go(cur + c[2]); };
    });
    box.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") go(cur - 1);
      if (e.key === "ArrowRight") go(cur + 1);
    });

    // người xem tự cuộn thì tạm dừng 3 giây
    function hold() { holdUntil = performance.now() + 3000; }
    ["wheel", "touchstart", "touchmove", "pointerdown"].forEach(function (t) {
      view.addEventListener(t, hold, { passive: true });
    });
    view.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") hover = true; });
    view.addEventListener("pointerleave", function () { hover = false; });
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: 0.4 }).observe(box);

    function tick(now) {
      if (!box.isConnected) return;
      var dt = Math.min(now - last, 100) / 1000;
      last = now;
      if (!visible || hover || still || now < holdUntil || !shot.complete || !shot.naturalWidth) {
        pos = view.scrollTop;
      } else {
        var max = view.scrollHeight - view.clientHeight;
        if (pos < max - 1) {
          wait += dt;
          if (wait > 1) view.scrollTop = pos = Math.min(max, pos + SPEED * dt);
        } else {
          wait += dt;
          if (wait > 3.5) go(cur + 1); // hết trang thì sang trang kế
        }
        if (pos >= max - 1 && wait < 1.5) wait = 1.5;
      }
      requestAnimationFrame(tick);
    }
    go(0);
    requestAnimationFrame(tick);
  }

  function scan() {
    document.querySelectorAll("img").forEach(build);
  }

  function start() {
    var style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);
    new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
    scan();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();