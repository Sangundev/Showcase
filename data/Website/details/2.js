// data/Website/details/2.js
// Dùng chung script slider / bảng ở cuối 1.js, nên nạp file này cùng trang với 1.js
window.PRODUCTS = window.PRODUCTS || [];

(function () {
  const U = "https://i.ibb.co/";
  const IMG = {
    main: "assets/img/Details/vfBXNKT-entertainment-main.webp",
    main1: "assets/img/Details/VYQFKz3N-entertainment-main1.webp",
    inner: "assets/img/Details/R46C9gr0-Home-pager.webp",
    outer: "assets/img/Details/VYhgKvwQ-entertainment-outer.webp",
    brand: "assets/img/Details/TDvHtSQ3-entertainment-brand.webp",
    tokens: "assets/img/Details/WN44rwrh-entertainment-system.webp",
    problem: "assets/img/Details/Q30BKKNZ-Brands.webp",
    admin: "assets/img/Details/S7WWDKKr-nh-m-n-h-nh-2026-12-30-l-c-18-51-29-s-a.webp",
  };
  const screen = (group, path, alt, note) => ({ group, src: U + path, alt, note });

  const holder = (id, data) => Object.assign({
    type: "image",
    alt: "tbl:" + id,
    src: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' id='tbl-" + id + "'/%3E",
  }, data);
  const strip = (id, cells) => holder(id, { cells });

  const SLIDER_BG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1600' height='1000'%3E%3Crect width='1600' height='1000' fill='%230b2a8f'/%3E%3C/svg%3E";

  // ===== Sơ đồ nền tối, vẽ bằng SVG =====
  const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const txt = (x, y, t, size, fill, weight, anchor) =>
    `<text x="${x}" y="${y}" font-size="${size || 12}" fill="${fill || "#e8e8ec"}" font-weight="${weight || 400}" text-anchor="${anchor || "middle"}">${esc(t)}</text>`;
  const rect = (x, y, w, h, stroke, fill) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill || "#0e0e12"}" stroke="${stroke || "#2c2c35"}"/>`;
  const path = (d, color) => `<path d="${d}" fill="none" stroke="${color || "#4a4a57"}"/>`;
  const box = (x, y, w, h, title, sub, stroke) =>
    rect(x, y, w, h, stroke) +
    txt(x + w / 2, y + (sub ? h / 2 - 2 : h / 2 + 4), title, 12, "#f2f2f5", 700) +
    (sub ? txt(x + w / 2, y + h / 2 + 14, sub, 10, "#8d8d98") : "");
  const figure = (alt, h, body) => ({
    type: "image",
    alt,
    src: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="1400" height="${h * 2}" viewBox="0 0 700 ${h}" font-family="Inter,Segoe UI,Arial,sans-serif"><rect width="700" height="${h}" fill="#060607"/>${body}</svg>`),
  });

  // 1. Bối cảnh: dịch vụ rời rạc -> một nền tảng -> hành trình -> giá trị
  const FIG_CONTEXT = figure("Từ bốn dịch vụ đến một hành trình chung", 290, (() => {
    let o = [["01", "Dịch vụ hiện có", 75], ["02", "Nền tảng chung", 243], ["03", "Hành trình khách", 448], ["04", "Giá trị", 638]]
      .map(([n, t, x]) => txt(x, 34, n, 10, "#77777f") + txt(x, 52, t, 12, "#f2f2f5", 700)).join("");
    [["Kids Cafe", "Vui chơi, tiệc", "#ff8fb1"], ["Billiards", "Bàn bida", "#ff9a2e"], ["Gaming Net", "PC eSports", "#3b82ff"], ["PS5", "Phòng riêng", "#9b7bff"]]
      .forEach(([t, d, c], i) => {
        const y = 80 + i * 52;
        o += box(20, y, 110, 42, t, d, c) + path(`M130 ${y + 21}H158V178H184`);
      });
    o += rect(184, 92, 118, 172, "#6d70c9");
    ["Một thương hiệu", "Một header, menu", "Một design system", "Một kênh liên hệ"]
      .forEach((t, i) => { o += txt(243, 124 + i * 40, t, 11); });
    o += path("M302 178H600");
    [["Khám phá", "Có gì?"], ["Chọn khu", "Hợp ai?"], ["Xem giá", "Bao nhiêu?"], ["Liên hệ", "Còn chỗ?"]]
      .forEach(([t, d], i) => {
        const x = 344 + i * 68;
        o += `<circle cx="${x}" cy="178" r="20" fill="#0e0e12" stroke="#5a5a68"/>` +
          txt(x, 182, i + 1, 12, "#fff", 700) + txt(x, 220, t, 11, "#f2f2f5", 700) + txt(x, 236, d, 10, "#8d8d98");
      });
    o += `<circle cx="638" cy="178" r="40" fill="#0e0e12" stroke="#8f92e8"/>` +
      txt(638, 175, "Khách", 11, "#fff", 700) + txt(638, 190, "đến chơi", 11, "#fff", 700) +
      txt(638, 242, "Quay lại, rủ thêm", 10, "#a9abff");
    return o;
  })());

  // 2. Phát hiện vấn đề: nhiều lối vào -> trang phân khu -> rời web để đặt chỗ
  const FIG_FLOW = figure("Luồng từ lối vào đến đặt chỗ", 320, (() => {
    let o = "";
    ["Banner trang chủ", "Tab ưu đãi mỗi ngày", "Menu & link nhanh", "Ô tìm kiếm", "Tin tức, sự kiện", "Trang tiệc sinh nhật"]
      .forEach((t, i) => {
        const y = 38 + i * 46;
        o += rect(20, y, 150, 32) + txt(32, y + 21, t, 11, "#e8e8ec", 400, "start") + path(`M170 ${y + 16}H194`);
      });
    o += path("M194 54V284") + path("M194 169H222");
    o += box(222, 138, 136, 62, "Trang phân khu", "Xem giá và ưu đãi", "#ff7a45") + txt(290, 128, "Điểm quyết định", 10, "#ff7a45", 700);
    o += path("M358 169H388") + path("M388 84V254");
    [["Zalo OA", "Hỏi giá, hỏi chỗ", 62], ["Hotline", "Gọi đặt bàn", 147], ["Đặt phòng", "Nút Booking ở PS5", 232]]
      .forEach(([t, d, y]) => {
        o += path(`M388 ${y + 22}H412`) + box(412, y, 122, 44, t, d) + path(`M534 ${y + 22}H556`);
      });
    o += path("M556 84V254") + path("M556 169H580") + box(580, 147, 100, 44, "Đến chơi", "Tại cơ sở");
    return o;
  })());

  // 3. Ma trận trạng thái: mỗi khu, khách thấy giá gì và làm gì tiếp
  const FIG_MATRIX = figure("Ma trận giá và bước tiếp theo", 306, (() => {
    let o = txt(20, 34, "Ma trận trạng thái", 11, "#7d8aa5", 700, "start") +
      txt(136, 34, "Khách chỉ cần thấy giá của mình và bước tiếp theo", 13, "#fff", 700, "start");
    const X = [80, 225, 420, 602];
    ["Khu", "Khách cần chốt", "Giá đang hiển thị", "Bước tiếp theo"].forEach((t, i) => { o += txt(X[i], 66, t, 10, "#77777f", 700); });
    o += rect(20, 76, 660, 210);
    [["Kids Cafe", "Số lượt cho bé", "Combo 1.499K – 3.899K", "Tư vấn qua Zalo"],
     ["Tiệc sinh nhật", "Gói tiệc, số bé", "3.100K / set 8 bé", "Liên hệ tư vấn"],
     ["Billiards", "Loại bàn, khung giờ", "80K – 110K / giờ", "Zalo hoặc hotline"],
     ["Gaming Net", "Khu máy", "25.000đ / giờ", "Tư vấn qua Zalo"],
     ["PS5", "Loại phòng, số giờ", "48K – 272K theo gói", "Đặt phòng"]]
      .forEach((r, i) => {
        const y = 102 + i * 42;
        r.forEach((t, k) => { o += txt(X[k], y, t, 11.5, k === 3 ? "#fff" : "#b9b9c2", k === 0 || k === 3 ? 700 : 400); });
        if (i < 4) o += path(`M34 ${y + 17}H666`, "#22222a");
      });
    return o;
  })());

  window.PRODUCTS.push({
    id: "website-entertainment-miatown",
    name: "MIA TOWN - Website khu vui chơi giải trí phức hợp",
    imgs: [IMG.main, IMG.main1],
    price: 0,
    color: "#225bff",
    dots: ["#225bff", "#ff8fb1"],
    isNew: 1,
    pin: true,
    kind: "case",
    brand: "MIA TOWN",
    fit: "iPhone Duo",
    label: "Web design",
    field: "Giải trí",

    detail: {
      eyebrow: "CASE STUDY · PRODUCT DESIGN · WEBSITE GIẢI TRÍ PHỨC HỢP",
      title: "MIA TOWN: Một điểm đến, nhiều thế giới vui chơi",
      lead: "Website cho khu giải trí phức hợp tại TP.HCM, nơi phụ huynh, cơ thủ và game thủ đều tìm được lối đi riêng.",
      desc: "Thiết kế kiến trúc thông tin, giao diện và design system để khách khám phá dịch vụ, xem giá, ưu đãi và liên hệ đặt chỗ qua Zalo hoặc hotline.",
      meta: [
        { k: "Vai trò", v: "UI/UX Designer" },
        { k: "Ngành", v: "Giải trí & F&B (B2C)" },
        { k: "Phạm vi", v: "IA / UI / Design System / Responsive / CMS" },
        { k: "Khách hàng", v: "MIA TOWN" },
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
          label: "Bối cảnh & thách thức",
          title: "Đưa bốn dịch vụ vào một hành trình đặt chỗ",
          text: "MIA TOWN có nhiều loại hình vui chơi tại cùng một địa điểm. Bài toán không chỉ là giới thiệu đủ dịch vụ, mà là giúp mỗi khách đi từ biết đến đến liên hệ đặt chỗ.",
          blocks: [
            { type: "image", src: IMG.problem, alt: "Thương hiệu MIA TOWN" },
            strip("mt-thach-thuc", [
              ["Bốn nhóm khách, bốn cách quyết định"],
              ["Giá theo lượt, giờ, phòng và combo"],
              ["Cá tính riêng, thương hiệu chung"],
              ["Đặt chỗ qua Zalo và hotline"],
            ]),
            FIG_CONTEXT,
          ],
        },
        {
          label: "Người dùng & vấn đề",
          title: "Ai quyết định, trong tình huống nào, vướng ở đâu",
          text: "Chân dung người dùng được dựng từ dịch vụ và nội dung website.",
          blocks: [
            holder("mt-users", {
              table: {
                head: ["", "Kids Cafe", "Billiards Club", "Gaming Net", "PS5"],
                rows: [
                  ["Người dùng", "Phụ huynh chọn và trả tiền, bé là người chơi", "Người rủ kèo trong nhóm bạn, đồng nghiệp, HSSV", "Game thủ đi một mình hoặc theo đội", "Cặp đôi hoặc nhóm bạn 2–3 người"],
                  ["Tình huống", "Tìm chỗ cuối tuần hoặc tổ chức sinh nhật", "Hẹn chơi sau giờ học, giờ làm hoặc đêm muộn", "Leo hạng, hẹn đội, tham gia giải đấu", "Hẹn hò, xem phim, chơi game đối kháng"],
                  ["Việc cần làm", "Cho con chơi vui, còn mình được thảnh thơi", "Chốt nhanh bàn và chi phí cho cả nhóm", "Chọn đúng khu máy để cả đội chơi mượt", "Có không gian riêng vừa số người, vừa túi tiền"],
                  ["Rào cản", "Chưa tin chỗ chơi an toàn, khó ước tổng chi phí", "Giá đổi theo loại bàn, giờ và combo nên khó so", "Không biết các khu khác nhau ở cấu hình nào", "Phải ghép loại phòng, số giờ và giờ nhận cuối"],
                ],
              },
            }),
          ],
        },
        {
          label: "Phát hiện vấn đề",
          title: "Lần theo luồng đặt chỗ để tìm điểm quyết định",
          text: "Trước khi vẽ giao diện từng trang, cần nhìn toàn bộ đường đi: khách vào từ đâu, dừng ở đâu để cân nhắc và rời website bằng cách nào.",
          blocks: [
            { type: "callout", text: "Trang phân khu là nơi khách quyết định: thấy đúng giá thì liên hệ, không thấy thì phải hỏi lại hoặc bỏ đi." },
            FIG_FLOW,
          ],
        },
        {
          label: "Độ phức tạp của trạng thái",
          title: "Một điểm đến, năm cách tính giá",
          text: "Mỗi khu có đơn vị tính và hành động tiếp theo khác nhau. Ma trận này là căn cứ để quyết định trang nào cần hiện gì trước.",
          blocks: [FIG_MATRIX],
        },
        {
          label: "Quyết định thiết kế",
          title: "Từ rào cản đến giải pháp",
          text: "Mỗi quyết định gắn với một rào cản. Header, menu, footer và kênh liên hệ dùng chung cho cả bốn khu.",
          blocks: [
            holder("mt-quyet-dinh", {
              table: {
                head: ["Khu", "Câu hỏi thiết kế", "Quyết định"],
                rows: [
                  ["Kids Cafe", "Làm sao để phụ huynh yên tâm trước khi đến?", "Ưu tiên ảnh không gian và hoạt động thật; tách trang tiệc với menu, backdrop rõ ràng"],
                  ["Billiards Club", "Làm sao để người rủ kèo tính được chi phí nhanh?", "Đưa giờ vàng và combo lên banner, giá theo loại bàn, hotline đặt bàn"],
                  ["Gaming Net", "Làm sao để đội chơi chọn đúng khu máy?", "Bốn thẻ MOBA, Arena, VIP, FPS cùng cấu trúc, mỗi khu một màu để so sánh"],
                  ["PS5", "Làm sao để chọn phòng mà không phải hỏi lại giá?", "Một bảng phòng × số giờ, ghi giờ nhận cuối ngay trong ô, nút đặt phòng ngay dưới"],
                ],
              },
            }),
          ],
        },
        {
          label: "Design system",
          title: "Nền tảng thống nhất cho nhiều chủ đề",
          text: "Thang màu chính và phụ có kiểm tra độ tương phản, cùng lưới thiết kế 1920px với vùng nội dung 1300px, giúp các trang khác tông vẫn đồng bộ khi bàn giao.",
          blocks: [
            strip("mt-he-thong", [["Màu sắc"], ["Kiểu chữ"], ["Lưới"], ["Thành phần"]]),
            { type: "image", src: IMG.tokens, alt: "Màu sắc, kiểu chữ và lưới" },
          ],
        },
        {
          label: "Giải pháp",
          title: "Mỗi trang trả lời một câu hỏi của khách",
          text: "Chọn trang mờ hai bên hoặc vuốt để chuyển, cuộn để xem chi tiết.",
          blocks: [
            {
              type: "image",
              src: SLIDER_BG,
              alt: "slider:miatown-screens",
              slides: [
                screen("Khám phá", "R46C9gr0/Home-pager.png", "Trang chủ", "Ở đây có gì và đang có ưu đãi nào?"),
                screen("Gia đình", "HTS1Shbb/kid-coffee.png", "Kids Cafe", "Con tôi sẽ chơi gì ở đây?"),
                screen("Gia đình", "Fk1QzpY5/birthday-party.png", "Tiệc sinh nhật", "Tiệc gồm những gì, trang trí ra sao?"),
                screen("Người chơi", "whMb7jsG/Bida-club.png", "Billiards Club", "Giá giờ chơi và combo thế nào?"),
                screen("Người chơi", "MDjmF8PF/Gaming-net.png", "Gaming Net", "Máy có mạnh, khu nào hợp với tôi?"),
                screen("Người chơi", "MkPs4zQ7/PS5.png", "PS5", "Phòng nào, giá bao nhiêu, có game gì?"),
                screen("Tin cậy", "8DftFvBK/About-Us.png", "Về MIA TOWN", "Đội ngũ nào đứng sau, khách đánh giá ra sao?"),
                screen("Tin cậy", "8LW7nZ3H/Detail-new.png", "Chi tiết tin tức", "Sắp có sự kiện gì?"),
                screen("Tuyển dụng", "9mqhKJJ7/Update-job.png", "Cơ hội việc làm", "Tôi ứng tuyển vị trí nào, bằng cách nào?"),
              ],
            },
          ],
        },
        {
          label: "Responsive",
          title: "Linh hoạt từ điện thoại đến màn hình gập",
          text: "Màn hình rộng giữ đầy đủ menu và bố cục nhiều cột. Trên điện thoại, menu thu gọn, ô tìm kiếm đặt ngay đầu trang, số liệu xếp lưới hai cột và các nút chat, gọi điện nổi ở góc dưới.",
          blocks: [{ type: "image", src: IMG.main1, alt: "Website trên màn hình gập" }],
        },
        {
          label: "Quản trị nội dung",
          title: "Đội ngũ tự cập nhật nội dung",
          text: "Trang quản trị cho phép quản lý bài viết, nội dung các khu vui chơi, đội ngũ, tài khoản và phân quyền, kèm trạng thái đăng và điểm SEO của từng bài.",
          blocks: [{ type: "image", src: IMG.admin, alt: "Trang quản lý bài viết" }],
        },
        {
          label: "Tổng kết",
          title: "Một MIA TOWN nhất quán qua nhiều thế giới",
          text: "Website gom các dịch vụ vào một hành trình chung, đồng thời để mỗi phân khu giữ cá tính riêng.",
          blocks: [
            holder("mt-tong-ket", {
              summary: {
                stats: [
                  ["Trang thiết kế", "9", "Trang chủ, 5 trang dịch vụ, giới thiệu, tin tức và tuyển dụng"],
                  ["Phân khu chơi", "4", "Kids Cafe, Billiards, Gaming Net, PS5"],
                  ["Nhận diện", "1 hệ thống", "Khung chung, chủ đề riêng"],
                ],
                root: ["Hệ giao diện MIA TOWN", "Màu sắc · Kiểu chữ · Lưới · Thành phần"],
                nodes: ["Kids Cafe", "Billiards", "Gaming Net", "PS5", "Sinh nhật"],
                note: "",
                quote: "MIA TOWN: mỗi người một cách chơi, cùng một điểm đến.",
              },
            }),
          ],
        },
      ],
    },
  });
})();

// ===== Bảng viền mảnh của MIA TOWN =====
if (typeof document !== "undefined") (function () {
  var css =
    ".mtt{width:100%;overflow-x:auto;border:1px solid #e2e2e7;border-radius:8px;text-align:left;cursor:auto}" +
    ".mtt table{width:100%;margin:0;border-collapse:collapse;table-layout:fixed;min-width:560px}" +
    ".mtt th,.mtt td{box-sizing:border-box;padding:14px;border:0;border-right:1px solid #e2e2e7;border-bottom:1px solid #e2e2e7;vertical-align:top;font-size:13px;line-height:1.5;font-weight:400;color:#515154;text-align:left}" +
    ".mtt th{color:#111;font-weight:600}" +
    ".mtt tr>*:last-child{border-right:0}.mtt tbody tr:last-child>*{border-bottom:0}" +
    ".mtt col.first{width:116px}";

  function add(parent, tag, text) {
    var e = document.createElement(tag);
    if (text) e.textContent = text;
    parent.appendChild(e);
    return e;
  }

  function find(img) {
    var found;
    (window.PRODUCTS || []).forEach(function (p) {
      ((p.detail && p.detail.sections) || []).forEach(function (s) {
        (s.blocks || []).forEach(function (b) {
          if (b.table && (b.alt === img.getAttribute("alt") || b.src === img.getAttribute("src"))) found = b.table;
        });
      });
    });
    return found;
  }

  function build(img) {
    if (img.mttDone) return;
    var t = find(img);
    if (!t) return;
    img.mttDone = true;
    var box = document.createElement("div");
    box.className = "mtt";
    box.onclick = function (e) { e.stopPropagation(); };
    var table = add(box, "table");
    var cols = add(table, "colgroup");
    t.head.forEach(function (h, i) {
      var col = add(cols, "col");
      if (!i) col.className = "first";
    });
    var head = add(add(table, "thead"), "tr");
    t.head.forEach(function (h) { add(head, "th", h); });
    var body = add(table, "tbody");
    t.rows.forEach(function (r) {
      var tr = add(body, "tr");
      r.forEach(function (c, i) { add(tr, i ? "td" : "th", c); });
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