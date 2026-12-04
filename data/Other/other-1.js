// data/Other/other-1.js
// Đọc window.OTHER_RAW (từ gallery-links.js) -> thêm vào window.PRODUCTS.
// Mỗi dòng là link http(s) hoặc đường dẫn local assets/... (sau khi chạy optimize-images.mjs).
// Lĩnh vực: ghi tay sau dấu " | " ở cuối dòng, nếu không có thì đoán theo tên file.
// loader.js sẽ tự gắn folder = "Other", file = "other-1".
(function () {
  window.PRODUCTS ||= [];

  // Thứ tự quan trọng: luật đứng trước thắng. Sửa/thêm từ khoá ở đây.
  const RULES = [
    [/QUANG CAO MODE|GIAY/, "Thời trang"],
    [/QUANG CAO/, "Quảng cáo"],
    [/LAI XE|DAO TAO/, "Đào tạo lái xe"],
    [/OTO|O TO|REM XE|AC QUY|^XE\b/, "Ô tô - Xe"],
    [/BIDA/, "Bida"],
    [/NAIL|SPA/, "Làm đẹp"],
    [/CO KHI|MAY MOC/, "Cơ khí"],
    [/DIEN LANH|THIET BI DIEN|NLMT/, "Điện - Năng lượng"],
    [/NONG SAN|RUOU SAM/, "Nông sản - Thực phẩm"],
    [/BON NUOC|\bSON\b/, "Vật liệu - Xây dựng"],
    [/MOCKUP/, "Mockup"],
    [/BANNER|BANER|HEDER|HEADER|SLIDE|SILDE/, "Banner"],
  ];

  const guessField = (name) => {
    const key = name.toUpperCase().replace(/[-_]+/g, " ").replace(/\s+\d+$/, "").trim();
    const hit = RULES.find(([re]) => re.test(key));
    return hit ? hit[1] : "Khác";
  };

  (window.OTHER_RAW || "")
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter((s) => /^(https?:\/\/|assets\/)/i.test(s))
    .forEach((line, i) => {
      const [url, manual] = line.split(/\s+\|\s+/);
      let file = decodeURIComponent(url.split("/").pop().split("?")[0]);
      // ảnh local có dạng <mã ibb>-<tên gốc>.webp: bỏ mã ibb để đoán lĩnh vực cho đúng
      if (/^assets\//i.test(url)) file = file.replace(/^[^-]+-/, "");
      const base = file.replace(/\.[a-z0-9]+$/i, "").replace(/[-_]+/g, " ").trim();
      const field = (manual || "").trim() || guessField(base);

      window.PRODUCTS.push({
        name: base || "Other " + (i + 1),
        img: url,
        label: "Other",
        field,            // card() hiện dòng này dưới ảnh
        industry: field,  // dùng cho bộ lọc "Lĩnh Vực" (nếu filters.js đọc industry)
        price: 0,
        isNew: 0,
        fit: "",
        kind: "other",
        detail: {},
      });
    });
})();