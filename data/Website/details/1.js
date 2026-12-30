// data/Website/details/1.js
window.PRODUCTS = window.PRODUCTS || [];

(function () {
  const DIR = "assets/img/Details/";
  const IMG = {
    main: DIR + "zWXZGkh6-mechanics-main.webp",
    main1: DIR + "vxZg9SzM-mechanics-main1.webp",
    inner: DIR + "8g66w1Rg-mechanics-inner.webp",
    outer: DIR + "DfngT3jZ-mechanics-outer.webp",
    brand: DIR + "xqq1c0fL-mechanics-brand.webp"  ,
    tokens: DIR + "ynXHDKLB-inman-2.webp",
    buttons: DIR + "S4w7vphG-inman-3.webp",
    bg: DIR + "SwFK6bgP-inman-5.webp",
  };
  const cards = (list) => ({ type: "cards", items: list.map((t, i) => ({ n: "0" + (i + 1), t })) });
  const node = (id, t, d, c, r, hl) => ({ id, t, d, c, r, hl });
  const graph = (nodes, edges) => ({ type: "graph", dark: true, cols: 3, nodes, edges });
  // group: chặng trong hành trình, alt: tên trang, note: câu hỏi mà trang đó trả lời
  const screen = (group, file, alt, note) => ({ group, src: DIR + file + ".webp", alt, note });

  // bảng và khối số liệu: khối ảnh giữ chỗ, được đoạn script cuối file vẽ lại
  const holder = (id, data) => Object.assign({
    type: "image",
    alt: "tbl:" + id,
    src: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' id='tbl-" + id + "'/%3E",
  }, data);
  const strip = (id, cells) => holder(id, { cells });

  const APP_PLACEHOLDER = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1600' height='1000'%3E%3Crect width='1600' height='1000' fill='%23d9d9de'/%3E%3C/svg%3E";

  window.PRODUCTS.push({
    id: "website-mechanical-inman",
    name: "INMAN Industry - Website doanh nghiệp công nghiệp",
    imgs: [IMG.main, IMG.main1],
    price: 0,
    color: "#0b1f6b",
    dots: ["#0b1f6b", "#d9251c"],
    isNew: 1,
    pin: 1,
    pin: true,   // các dự án muốn ghim khác
    kind: "case",
    brand: "INMAN",
    fit: "iPhone Duo",
    label: "Web design",
    field: "Công nghiệp",

    detail: {
      eyebrow: "CASE STUDY · NHẬN DIỆN SỐ · WEBSITE B2B",
      title: "INMAN: Nhận diện thương hiệu trên nền tảng số",
      lead: "Website ba ngôn ngữ định hình sự hiện diện số của thương hiệu công nghiệp Trung Quốc tại Việt Nam.",
      desc: "Thiết kế kiến trúc thông tin, giao diện và design system, giúp khách hàng B2B tìm thiết bị, đánh giá độ tin cậy và liên hệ với INMAN.",
      meta: [
        { k: "Vai trò", v: "UI/UX Designer" },
        { k: "Ngành", v: "Thiết bị công nghiệp (B2B)" },
        { k: "Phạm vi", v: "IA / UI / Design System / Responsive" },
        { k: "Khách hàng", v: "Inman Industry" },
        { k: "Năm", v: "2026" },
      ],
      hero: IMG.main1,
      duo: {
        src: "assets/duo/index.html",
        outer: IMG.outer,
        inner: IMG.inner,
        portrait: IMG.inner,
        seated: IMG.inner,
        standing: IMG.tokens,
        durability: IMG.brand,
      },
      sections: [
        {
          label: "Bài toán",
          title: "Định vị thương hiệu Trung Quốc tại thị trường Việt Nam",
          text: "INMAN có trụ sở chính tại Trung Quốc, công ty mẹ là Công ty TNHH Thương mại Quốc tế Iron Liêu Ninh. Tại Việt Nam, Công ty TNHH Công nghiệp Inman (TP.HCM) cung cấp giải pháp và thiết bị công nghiệp. Website là điểm chạm số trọng tâm, giúp khách hàng nhận diện thương hiệu, hiểu nguồn gốc và đánh giá năng lực của INMAN.",
          blocks: [
            { type: "image", src: "assets/img/Details/cSZ9Wr2J-inman-1.webp", alt: "Tổng quan các trang" },
            { type: "callout", text: "Làm thế nào để INMAN được nhận diện nhất quán trên mọi trang và mọi ngôn ngữ?" },
            strip("bai-toan", [
              ["Nhận diện thương hiệu"],
              ["Nguồn gốc"],
              ["Lĩnh vực hoạt động"],
              ["Năng lực"],
              ["Ba ngôn ngữ"],
            ]),
          ],
        },
        {
          label: "Kiến trúc thông tin",
          title: "Kiến trúc dẫn dắt câu chuyện thương hiệu",
          text: "Nội dung được tổ chức theo trình tự: nhận diện, giải pháp, năng lực và liên hệ.",
          blocks: [
            graph(
              [
                node("h", "Trang chủ", "Nhận diện thương hiệu", 2, 1),
                node("p", "Sản phẩm & dịch vụ", "Đúng nhu cầu?", 2, 2),
                node("a", "Về INMAN", "Nguồn gốc thương hiệu", 1, 3),
                node("b", "Lợi thế & đối tác", "Có đáng tin?", 3, 3),
                node("c", "Liên hệ", "Hotline · Zalo · email", 2, 4, true),
              ],
              [["h", "p"], ["p", "a", "side"], ["p", "b", "side"], ["a", "c", "vh"], ["b", "c", "vh"]],
            ),
          ],
        },
        {
          label: "Quyết định thiết kế",
          title: "Ba định hướng thiết kế cho nhận diện số",
          text: "Mỗi định hướng giải quyết một thách thức nhận diện cụ thể.",
          blocks: [
            strip("quyet-dinh", [
              ["Gắn thương hiệu với năng lực", "Đối tác và dự án thực tế"],
              ["Thống nhất nhận diện", "Logo, màu sắc, kiểu chữ"],
              ["Một hình ảnh đa ngôn ngữ", "Chung bố cục và thành phần"],
            ]),
          ],
        },
        {
          label: "Design system",
          title: "Ngôn ngữ thiết kế đồng nhất",
          text: "Màu sắc, kiểu chữ, lưới và trạng thái nút được chuẩn hóa thành hệ thống, bảo đảm tính nhất quán và thuận lợi khi bàn giao.",
          blocks: [
            strip("he-thong", [
              ["Màu sắc"],
              ["Kiểu chữ"],
              ["Lưới"],
              ["Trạng thái nút"],
            ]),
            { type: "image", src: IMG.tokens, alt: "Màu sắc, kiểu chữ và lưới" },
            { type: "image", src: IMG.buttons, alt: "Thành phần và trạng thái" },
          ],
        },
        {
          label: "Giải pháp",
          title: "Nhận diện xuyên suốt mọi điểm chạm",
          text: "Giao diện được trình bày theo hành trình khách hàng. Chọn trang mờ hai bên hoặc vuốt để chuyển, cuộn để xem chi tiết.",
          blocks: [
            {
              type: "image",
              src: IMG.bg,
              alt: "slider:inman-screens",
              slides: [
                screen("Khám phá", "SXQRtHkG-Home-page", "Trang chủ", "Công ty làm gì và tôi nên đi tiếp đến đâu?"),
                screen("Khám phá", "XfwCPWqd-S-n-ph-m", "Sản phẩm", "Công ty có thiết bị tôi cần không?"),
                screen("Khám phá", "gb6364pp-Chi-ti-t-s-n-ph-m", "Chi tiết sản phẩm", "Thiết bị này có đúng nhu cầu không?"),
                screen("Khám phá", "pvHxZ5gP-D-ch-V", "Dịch vụ", "Công ty hỗ trợ kỹ thuật những gì?"),
                screen("Khám phá", "Hp2jJFXH-Services", "Services", "Danh mục dịch vụ cho khách đọc tiếng Anh."),
                screen("Khám phá", "bgZw0jKZ-Detail-Services", "Chi tiết Services", "Dịch vụ này gồm những gì?"),
                screen("Tin cậy", "pvNT1GJv-H-S", "Hồ sơ công ty", "Ai đứng sau công ty?"),
                screen("Tin cậy", "kgnJR6Lb-i-Ng", "Đội ngũ", "Ai sẽ làm việc với tôi?"),
                screen("Tin cậy", "Fkyqp29H-i-t-c", "Đối tác", "Công ty đã hợp tác với ai?"),
                screen("Tin cậy", "LhBrtfDH-Chi-nh-nh", "Chi nhánh", "Công ty có mặt ở đâu?"),
                screen("Tin cậy", "GvCTYJtR-Tin-t-c", "Tin tức", "Công ty có đang hoạt động không?"),
                screen("Tin cậy", "zHZNmsyh-Chi-ti-t", "Trang chi tiết", "Nội dung đầy đủ của một mục."),
                screen("Liên hệ", "2VV0y6y-Lien-h", "Liên hệ", "Liên hệ bằng cách nào nhanh nhất?"),
                screen("Đa ngôn ngữ", "BV21Dn6f-Home-page-China", "Trang chủ tiếng Trung", "Cùng một cấu trúc cho khách đọc tiếng Trung."),
              ],
            },
          ],
        },
        {
          label: "Quản trị nội dung",
          title: "Quản lý nội dung bằng ứng dụng trên máy",
          text: "Ứng dụng chạy cục bộ trên máy tính, dùng để quản lý nội dung website và giữ hình ảnh thương hiệu nhất quán khi cập nhật.",
          blocks: [
            { type: "image", src: DIR + "dns-config.jpg", alt: "Cấu hình DNS tên miền" },
            { type: "image", src: DIR + "app-quan-tri.jpg", alt: "Ứng dụng quản lý nội dung" },
          ],
        },
        {
          label: "Tổng kết",
          title: "Một diện mạo số thống nhất cho INMAN",
          text: "Website hội tụ nguồn gốc, năng lực, dịch vụ và đối tác trong một hệ nhận diện chung trên ba ngôn ngữ.",
          blocks: [
            holder("tong-ket", {
              summary: {
                stats: [
                  ["Màn hình thiết kế", "14", "Trang chủ, sản phẩm, dịch vụ, hồ sơ, đối tác, tin tức và liên hệ"],
                  ["Ngôn ngữ", "3", "Việt, Anh, Trung"],
                  ["Nhận diện", "1 hệ thống", "Dùng chung cho mọi trang"],
                ],
                root: ["Hệ nhận diện số INMAN", "Màu sắc · Kiểu chữ · Lưới · Nút"],
                nodes: ["Sản phẩm", "Dịch vụ", "Hồ sơ & đội ngũ", "Đối tác", "Liên hệ"],
                note: "Cùng một quy chuẩn giao diện giúp các nhóm trang giữ trải nghiệm nhất quán.",
                quote: "INMAN: thương hiệu công nghiệp Trung Quốc, hiện diện số nhất quán tại Việt Nam.",
              },
            }),
          ],
        },
      ],
    },
  });
})();

// ===== Slider cho ảnh nền (gộp sẵn, không cần file riêng) =====
if (typeof document !== "undefined") (function () {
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

  css +=
    ".bgs-view{touch-action:pan-y;cursor:grab;will-change:transform}" +
    ".bgs-view:active{cursor:grabbing}" +
    ".bgs .bgs-nav{transition:transform .5s cubic-bezier(.34,1.8,.64,1),background .2s;-webkit-tap-highlight-color:transparent}" +
    ".bgs .bgs-nav:hover{transform:scale(1.1);background:#fff}" +
    ".bgs .bgs-nav:active{transform:scale(.82);transition-duration:.1s}" +
    ".bgs .bgs-dot{transition:width .5s cubic-bezier(.34,1.8,.64,1),opacity .3s,background .3s}";

  css +=
    ".bgs-view{z-index:2;left:19%;right:19%}" +
    ".bgs .bgs-peek{position:absolute;z-index:1;top:24%;bottom:0;width:24%;padding:0;overflow:hidden;background:#fff;filter:blur(2.5px) brightness(.75);opacity:.7;transition:transform .5s cubic-bezier(.34,1.8,.64,1),filter .3s,opacity .3s}" +
    ".bgs .bgs-peek img{display:block;width:100%;height:100%;object-fit:cover;object-position:top;margin:0;border-radius:0}" +
    ".bgs .bgs-peek-l{left:-6%}.bgs .bgs-peek-r{right:-6%}" +
    ".bgs .bgs-peek:hover{filter:blur(1px) brightness(.9);opacity:.95;transform:translateY(-2%)}" +
    ".bgs .bgs-nav{z-index:3;opacity:0}" +
    ".bgs:hover .bgs-nav,.bgs .bgs-nav:focus-visible{opacity:1}" +
    ".bgs .bgs-nav{transition:transform .5s cubic-bezier(.34,1.8,.64,1),opacity .25s}" +
    "@media(hover:none){.bgs .bgs-nav{opacity:.85}}" +
    "@media(max-width:600px){.bgs-view{left:14%;right:14%}.bgs .bgs-peek{width:18%}}";

  // 3D cho hai trang bên, thanh tiến độ trên chấm đang chọn
  css +=
    ".bgs .bgs-peek{width:19%;top:27%;bottom:9%;border-radius:8px;box-shadow:0 18px 36px rgba(0,0,0,.45);transform:perspective(900px) rotateY(var(--ry))}" +
    ".bgs .bgs-peek-l{left:-1%;--ry:34deg}.bgs .bgs-peek-r{right:-1%;--ry:-34deg}" +
    ".bgs .bgs-peek:hover{transform:perspective(900px) rotateY(calc(var(--ry) * .4)) scale(1.07)}" +
    ".bgs .bgs-peek:active{transform:perspective(900px) rotateY(var(--ry)) scale(.95);transition-duration:.12s}" +
    ".bgs .bgs-dot[aria-current=true]{width:28px;background:linear-gradient(90deg,#fff var(--p,0%),rgba(255,255,255,.4) var(--p,0%))}" +
    "@media(max-width:600px){.bgs .bgs-peek{width:15%}}";

  css +=
    ".bgs-foot{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;margin-top:12px}" +
    ".bgs-foot .bgs-dots{position:static;display:flex;flex-wrap:wrap;justify-content:center;gap:5px}" +
    ".bgs-foot .bgs-dot{width:6px;height:6px;padding:0;border:0;border-radius:6px;cursor:pointer;background:#c7c7cc;transition:width .3s}" +
    ".bgs-foot .bgs-dot[aria-current=true]{width:22px;background:linear-gradient(90deg,#0b1f6b var(--p,0%),#c7c7cc var(--p,0%))}";

  // đường cong lò xo (giảm chấn 0.7): vượt đích một chút rồi lắng lại
  function spring(el, fromX, toX, fromS, toS, fromO, toO, fromR, toR) {
    fromR = fromR || 0;
    toR = toR || 0;
    var frames = [], z = 0.7, w = 13, wd = w * Math.sqrt(1 - z * z), T = 0.7;
    for (var i = 0; i <= 42; i++) {
      var t = (i / 42) * T;
      var p = i === 42 ? 1 : 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + (z * w / wd) * Math.sin(wd * t));
      var q = Math.min(1, p);
      frames.push({
        transform: "perspective(1200px) translateX(" + (fromX + (toX - fromX) * p) + "px) rotateY(" + (fromR + (toR - fromR) * p) + "deg) scale(" + (fromS + (toS - fromS) * p) + ")",
        opacity: fromO + (toO - fromO) * q
      });
    }
    return el.animate(frames, { duration: T * 1000, fill: "none" });
  }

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
    var foot = document.createElement("div");
    foot.className = "bgs-foot";
    box.parentNode.style.background = "transparent"; // bỏ nền xám phía sau dãy chấm
    box.parentNode.insertBefore(foot, box.nextSibling);
    var peeks = [-1, 1].map(function (step) {
      var b = el("button", "bgs-peek " + (step < 0 ? "bgs-peek-l" : "bgs-peek-r"), box);
      b.type = "button";
      b.setAttribute("aria-label", step < 0 ? "Trang trước" : "Trang sau");
      var img = el("img", "", b);
      img.alt = "";
      b.onclick = function (e) { e.stopPropagation(); go(cur + step); };
      return img;
    });
    var n = block.slides.length, cur = 0, pos = 0, last = 0, wait = 0, holdUntil = 0;
    var hover = false, visible = false;
    var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var dotsBox = el("div", "bgs-dots", foot);
    var dots = block.slides.map(function (s, k) {
      var d = el("button", "bgs-dot", dotsBox);
      d.type = "button";
      d.setAttribute("aria-label", s.alt || "Ảnh " + (k + 1));
      d.onclick = function (e) { e.stopPropagation(); go(k); };
      return d;
    });
    var ghost = null;
    function go(k, from) {
      var next = (k + n) % n;
      var dir = k > cur ? 1 : -1;
      var move = !still && shot.src && next !== cur;
      from = from || 0; // vị trí ngón tay đang kéo tới
      if (move) {
        if (ghost) ghost.remove();
        var old = ghost = view.cloneNode(true); // bản sao trang cũ để trượt ra
        old.setAttribute("aria-hidden", "true");
        old.style.pointerEvents = "none";
        old.style.transform = "";
        box.insertBefore(old, view);
        old.scrollTop = view.scrollTop;
        var dist = box.clientWidth * 0.8;
        spring(old, from, -dir * dist, 1, 0.82, 1, 0, 0, dir * 35).onfinish = function () { old.remove(); };
        old.style.opacity = 0;
        view.style.transform = "";
        spring(view, dir * dist + from, 0, 0.82, 1, 0.3, 1, -dir * 35, 0);
        peeks.forEach(function (img) { spring(img, dir * 40, 0, 1.15, 1, 0.2, 1); });
      }
      cur = next;
      var s = block.slides[cur];
      shot.src = s.src;
      shot.alt = s.alt || "";
      view.scrollTop = pos = wait = 0;
      dots.forEach(function (d, j) { d.setAttribute("aria-current", j === cur); });
      peeks[0].src = block.slides[(cur - 1 + n) % n].src;
      peeks[1].src = block.slides[(cur + 1) % n].src;
    }
    [["bgs-prev", "‹", -1, "Trang trước"], ["bgs-next", "›", 1, "Trang sau"]].forEach(function (c) {
      var b = el("button", "bgs-nav " + c[0], box);
      b.type = "button";
      b.textContent = c[1];
      b.setAttribute("aria-label", c[3]);
      b.onclick = function (e) { e.stopPropagation(); go(cur + c[2]); };
    });
    var sx = null, sy = 0, dx = 0, dragging = false;
    view.addEventListener("dragstart", function (e) { e.preventDefault(); });
    view.addEventListener("pointerdown", function (e) { sx = e.clientX; sy = e.clientY; dx = 0; dragging = false; });
    view.addEventListener("pointermove", function (e) {
      if (sx === null) return;
      var x = e.clientX - sx, y = e.clientY - sy;
      if (!dragging) {
        if (Math.abs(x) < 8 || Math.abs(x) < Math.abs(y)) return;
        dragging = true;
        view.setPointerCapture(e.pointerId);
      }
      dx = x;
      hold();
      view.style.transform = "translateX(" + dx * 0.85 + "px) scale(.98)";
    });
    function release() {
      if (sx === null) return;
      sx = null;
      if (!dragging) return;
      var x = dx * 0.85;
      view.style.transform = "";
      if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1), x);
      else if (!still) spring(view, x, 0, 0.98, 1, 1, 1); // kéo chưa đủ thì nảy về
    }
    view.addEventListener("pointerup", release);
    view.addEventListener("pointercancel", release);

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
      var m = view.scrollHeight - view.clientHeight;
      var done = m > 1 ? view.scrollTop / m : Math.min(1, wait / 3.5);
      dots[cur].style.setProperty("--p", (still ? 100 : Math.round(done * 100)) + "%");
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
// ===== Dải ô viền mảnh =====
if (typeof document !== "undefined") (function () {
  var css =
    ".tbx{width:100%;display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);border:1px solid #e2e2e7;border-radius:8px;overflow:hidden;text-align:left;cursor:auto}" +
    ".tbx-cell{display:flex;flex-direction:column;justify-content:center;gap:4px;min-height:76px;padding:14px 18px;font-size:14px;line-height:1.45;color:#515154;box-shadow:1px 1px 0 #e2e2e7}" +
    ".tbx-cell small{font-size:12px;color:#8e8e93}" +
    ".tbs{width:100%;text-align:left;color:#111;cursor:auto}" +
    ".tbs-stats{display:grid;grid-template-columns:1.55fr 1fr;gap:8px}" +
    ".tbs-stat{display:flex;flex-direction:column;gap:10px;padding:22px;border:1px solid #e2e2e7;border-radius:8px}" +
    ".tbs-stat small{font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#8e8e93}" +
    ".tbs-stat strong{font-size:30px;line-height:1.15}" +
    ".tbs-stat span{font-size:13px;line-height:1.55;color:#6e6e73}" +
    ".tbs-stat:first-child{grid-row:span 2;background:#111216;border-color:#111216;color:#fff}" +
    ".tbs-stat:first-child strong{font-size:96px;line-height:1}" +
    ".tbs-stat:first-child span{margin-top:auto;color:#b0b0b6}" +
    ".tbs-stat:nth-child(2){background:#f0f0f4;border-color:#f0f0f4}" +
    ".tbs-tree{margin-top:32px;padding:24px 20px;border-radius:8px;background:#f7f7f9;text-align:center}" +
    ".tbs-root{display:inline-block;padding:16px 48px;border-radius:6px;background:#111216;color:#fff;font-size:14px;font-weight:700}" +
    ".tbs-root small{display:block;margin-top:4px;font-size:11px;font-weight:400;color:#a0a0a8}" +
    ".tbs-kids{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-top:64px;position:relative}" +
    ".tbs-kids::before{content:'';position:absolute;left:calc(10% - 3px);right:calc(10% - 3px);top:-32px;border-top:1px solid #b8b8c0}" +
    ".tbs-kids div{position:relative;display:flex;align-items:center;justify-content:center;min-height:52px;padding:6px;border:1px solid #dcdce2;border-radius:6px;background:#fff;font-size:12px;font-weight:600}" +
    ".tbs-kids div::before{content:'';position:absolute;left:50%;bottom:100%;height:32px;border-left:1px solid #b8b8c0}" +
    ".tbs-kids div:nth-child(3)::before{height:64px}" +
    ".tbs .tbs-note{margin:16px 0 0;font-size:13px;line-height:1.6;color:#6e6e73}" +
    ".tbs .tbs-quote{margin:40px 0 0;font-size:22px;line-height:1.45;font-weight:700;color:#111}" +
    "@media(max-width:600px){.tbs-stats{grid-template-columns:1fr}.tbs-stat:first-child{grid-row:auto}" +
    ".tbs-kids{grid-template-columns:1fr;margin-top:12px}.tbs-kids::before,.tbs-kids div::before{display:none}}" +
    "@media(max-width:600px){.tbx{grid-auto-flow:row;grid-template-columns:1fr 1fr}.tbx-cell{min-height:56px;padding:12px}}";

  function add(parent, tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    parent.appendChild(e);
    return e;
  }

  function find(img) {
    var alt = img.getAttribute("alt") || "", src = img.getAttribute("src") || img.getAttribute("data-src") || "";
    var found;
    (window.PRODUCTS || []).forEach(function (p) {
      ((p.detail && p.detail.sections) || []).forEach(function (s) {
        (s.blocks || []).forEach(function (b) {
          if ((b.cells || b.summary) && (b.alt === alt || b.src === src)) found = b;
        });
      });
    });
    return found;
  }

  function build(img) {
    if (img.tbxDone) return;
    var block = find(img);
    if (!block) return;
    img.tbxDone = true;
    var box = document.createElement("div");
    box.className = "tbx";
    box.onclick = function (e) { e.stopPropagation(); };
    if (block.summary) {
      var m = block.summary;
      box.className = "tbs";
      var grid = add(box, "div", "tbs-stats");
      m.stats.forEach(function (it) {
        var card = add(grid, "div", "tbs-stat");
        add(card, "small", "", it[0]);
        add(card, "strong", "", it[1]);
        add(card, "span", "", it[2]);
      });
      var tree = add(box, "div", "tbs-tree");
      var root = add(tree, "div", "tbs-root", m.root[0]);
      add(root, "small", "", m.root[1]);
      var kids = add(tree, "div", "tbs-kids");
      m.nodes.forEach(function (t) { add(kids, "div", "", t); });
      add(box, "p", "tbs-note", m.note);
      add(box, "p", "tbs-quote", m.quote);
    } else block.cells.forEach(function (c) {
      var cell = add(box, "div", "tbx-cell", c[0]);
      if (c[1]) add(cell, "small", "", c[1]);
    });
    img.style.setProperty("display", "none", "important");
    img.parentNode.style.background = "transparent";
    img.parentNode.insertBefore(box, img);
  }

  function start() {
    var style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);
    function scan() { document.querySelectorAll("img").forEach(build); }
    new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
    scan();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();

// ===== Danh mục bên trái đứng yên khi cuộn + nút lướt lên đầu trang =====
if (typeof document !== "undefined") (function () {
  var TOP = 96; // khoảng cách từ mép trên tới danh mục khi cuộn (px)
  var ID = "website-mechanical-inman";
  var css =
    "@media(min-width:900px){.cs-side{position:sticky!important;top:" + TOP + "px!important;align-self:start!important;height:max-content!important}}" +
    ".cs-top{position:fixed;right:32px;bottom:32px;z-index:999;width:44px;height:44px;border:0;border-radius:50%;background:#111;color:#fff;font-size:18px;cursor:pointer;opacity:0;visibility:hidden;transform:translateY(8px);transition:opacity .25s,transform .25s,visibility .25s}" +
    ".cs-top.on{opacity:1;visibility:visible;transform:none}" +
    "@media(max-width:600px){.cs-top{right:16px;bottom:16px}}";
  var sides = [], btn;

  function labels() {
    var list = [];
    (window.PRODUCTS || []).forEach(function (p) {
      if (p.id === ID) p.detail.sections.forEach(function (s) { list.push(s.label); });
    });
    return list;
  }

  function mark() {
    var names = labels();
    sides = sides.filter(function (e) { return e.isConnected; });
    document.querySelectorAll("div,span,p,h2,h3,h4,h6").forEach(function (e) {
      if (e.children.length || names.indexOf(e.textContent.trim()) < 0) return;
      var col = e.parentElement;
      // chỉ ghim khi khung cha là cột danh mục (ít chữ), không ghim cả mục
      if (!col || col.textContent.trim().length > 60 || sides.indexOf(col) > -1) return;
      col.classList.add("cs-side");
      sides.push(col);
    });
    update();
  }

  // tìm vùng đang cuộn: cửa sổ hoặc khung chi tiết có thanh cuộn riêng
  function scroller() {
    for (var e = sides[0] && sides[0].parentElement; e && e !== document.body && e !== document.documentElement; e = e.parentElement) {
      if (/(auto|scroll)/.test(getComputedStyle(e).overflowY) && e.scrollHeight > e.clientHeight) return e;
    }
    return document.scrollingElement;
  }

  function update() {
    btn.classList.toggle("on", sides.length > 0 && sides[0].getClientRects().length > 0 && scroller().scrollTop > 600);
  }

  function start() {
    var style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);
    btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cs-top";
    btn.textContent = "↑";
    btn.setAttribute("aria-label", "Lên đầu trang");
    btn.onclick = function () {
      var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      scroller().scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
    };
    document.body.appendChild(btn);
    var queued = false;
    new MutationObserver(function () {
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () { queued = false; mark(); });
    }).observe(document.body, { childList: true, subtree: true });
    document.addEventListener("scroll", update, true);
    mark();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();