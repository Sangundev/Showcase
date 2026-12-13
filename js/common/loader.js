(() => {
  const slugify = (s) =>
    String(s || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

  // slug theo thương hiệu; trùng thương hiệu thì thêm tên file
  window.projectSlug = (p) => {
    const base = slugify(p.brand || p.name) || p.file || p.id;
    const same = (window.PRODUCTS || []).filter((x) => slugify(x.brand || x.name) === base);
    return same.length > 1 ? `${base}-${p.file}` : base;
  };

  const DATA_DIR = "data";
  const COUNT = { Mobbile: 0, Branding: 0, Other: 0, Website: 0 };
  // dự án Mini app: data/app/<số>.js, thêm file mới thì tăng số ở đây
  const APP_COUNT = 2;
  const APP_FILES = Array.from({ length: APP_COUNT }, (_, i) => ({
    src: `${DATA_DIR}/app/${i + 1}.js`,
    folder: "Mobbile", // giữ đúng giá trị mà tab "Mini app" đang lọc
    file: `app-${i + 1}`,
  }));
  // dự án Website nằm trong thư mục con: data/Website/<lĩnh vực>/<số>.js
  // thêm file mới thì chỉ cần tăng số lượng ở đây
  const SUB_COUNT = {
    "details": 1,
    "BEAUTY&WELLNESS": 4,
    "RETAIL": 4,
    "EDUCATION": 2,
    "FNB": 7,
    "TRAVEL&TOURISM": 5,
    "OTHER": 9,
    "INTERIOR&CONSTRUCTION": 6,
    "MECHANICAL": 2,
  };
  // dự án Other: data/Other/<phân mục>/<số>.js, thêm file mới thì tăng số ở đây
  const OTHER_SUB_COUNT = {
    "Banner": 1,
    "Social": 1,
    "Catalogue": 1,
    // "Logo": 1,       // bật khi đã tạo data/Other/Logo/1.js
    // "Billboard": 1,  // bật khi đã tạo data/Other/Billboard/1.js
  };
  const SUB_FILES = [
    ...Object.entries(SUB_COUNT).flatMap(([dir, n]) =>
      Array.from({ length: n }, (_, i) => `Website/${dir}/${i + 1}`),
    ),
    ...Object.entries(OTHER_SUB_COUNT).flatMap(([dir, n]) =>
      Array.from({ length: n }, (_, i) => `Other/${dir}/${i + 1}`),
    ),
  ];

  // mở sẵn kết nối tới host ảnh (DNS + TLS), ảnh đầu tiên không phải chờ bắt tay
  ["https://wsrv.nl", "https://i.ibb.co"].forEach((href) =>
    [false, true].forEach((cors) => {
      const l = document.createElement("link");
      l.rel = "preconnect";
      l.href = href;
      if (cors) l.crossOrigin = "anonymous"; // ảnh nạp bằng CORS (three.js) dùng kết nối riêng
      document.head.append(l);
    }),
  );

  const cfg = document.currentScript ? document.currentScript.dataset : {};
  const list = (s) => (s ? s.split(",").map((x) => x.trim()).filter(Boolean) : []);
  const q = new URLSearchParams(location.search);
  const key = q.get("p") || q.get("id");

  const dataFiles = [
    ...Object.entries(COUNT).flatMap(([folder, n]) =>
      Array.from({ length: n }, (_, i) => {
        const file = `${folder.toLowerCase()}-${i + 1}`;
        return { src: `${DATA_DIR}/${folder}/${file}.js`, folder, file };
      }),
    ),
    ...SUB_FILES.map((path) => ({
      src: `${DATA_DIR}/${path.split("/").map(encodeURIComponent).join("/")}.js`,
      folder: path.split("/")[0],
      sub: path.split("/")[1], // tên thư mục lĩnh vực: FNB, OTHER, MECHANICAL...
      file: path.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""),
    })),
    ...APP_FILES,
  ];

  // máy local (Live Server): mỗi lần tải lại trang là một số mới, không bao giờ dính cache.
  // Khi deploy (GitHub Pages): dùng số cố định để trình duyệt vẫn cache được.
  const IS_LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  const VER = IS_LOCAL ? String(Date.now()) : "20261204d";

  // thông tin liên hệ dùng chung cho mọi dự án
  const CONTACT = {
    email: "nguyenngocsang1682@email.com",
    chatLabel: "Zalo",
    chat: "037 405 9466",
    cv: "https://drive.google.com/file/d/1NM2FZYTSMAeI21XnV1BBYmiTZ3kDDEfX/view?usp=sharing",
  };
  const load = (src, onRun) =>
    new Promise((done) => {
      const s = document.createElement("script");
      s.src = src + (src.includes("?") ? "&" : "?") + "v=" + VER;
      s.async = false; // tải song song, nhưng chạy theo đúng thứ tự thêm vào
      s.onload = () => { if (onRun) onRun(); done(); };
      s.onerror = () => { console.warn("Không tải được: " + src); done(); };
      (document.body || document.head).append(s);
    });

  const loadData = async (files) => {
    let seen = window.PRODUCTS.length;
    await Promise.all(
      files.map(({ src, folder, file, sub }) =>
        load(src, () => {
          // script chạy đúng thứ tự, nên phần vừa thêm là của file này
          const added = window.PRODUCTS.slice(seen);
          seen = window.PRODUCTS.length;
          if (!added.length) console.warn("File không thêm dự án nào: " + src);
          added.forEach((p) => {
            p.folder = folder;
            p.file = file;
            if (sub) p.sub = sub;
            if (p.detail) p.detail.contact = { ...CONTACT };
          });
        }),
      ),
    );
  };
  const loadScripts = async (srcs) => { for (const src of srcs) await load(src); };

  // dự án có pinned luôn đứng đầu, giữ nguyên thứ tự còn lại
   let shuffled = false;
  const pinFirst = () => {
    const P = window.PRODUCTS;
    const pinned = P.filter((p) => p.pinned);
    const rest = P.filter((p) => !p.pinned);
    // xáo ngẫu nhiên các Mini app không ghim, chỉ xáo 1 lần mỗi lần tải trang
    if (!shuffled) {
      shuffled = true;
      const pos = [];
      const apps = [];
      rest.forEach((p, i) => { if (p.file === "app-2") { pos.push(i); apps.push(p); } });
      for (let i = apps.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [apps[i], apps[j]] = [apps[j], apps[i]];
      }
      pos.forEach((k, n) => { rest[k] = apps[n]; });
    }
    P.splice(0, P.length, ...pinned, ...rest);
  };

  (async () => {
    window.PRODUCTS ||= [];
    await loadScripts(list(cfg.before));

    // Trang chi tiết có ?p= hợp lệ: chỉ nạp đúng 1 file, vẽ ngay, phần còn lại nạp nền
    const one = key && dataFiles.find((f) => f.file === String(key).toLowerCase());
    if (cfg.single !== undefined && one) {
      await loadData([one]);
      await loadScripts(list(cfg.after));
      pinFirst();
      document.dispatchEvent(new Event("products:ready"));
      await loadData(dataFiles.filter((f) => f !== one));
      pinFirst();
      document.dispatchEvent(new Event("products:all"));
      return;
    }

    // Trang danh sách (hoặc chi tiết không có ?p= hợp lệ): nạp tất cả
    await loadData(dataFiles);
    await loadScripts(list(cfg.after));
    pinFirst();
    document.dispatchEvent(new Event("products:ready"));
    document.dispatchEvent(new Event("products:all"));
  })();
})();