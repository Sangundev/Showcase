// data/Other/Social/other-common.js
// Hàm dùng chung cho các file data/Other/<Loại>/1.js
// Mỗi dòng: link http(s) hoặc đường dẫn assets/..., có thể ghi lĩnh vực sau " | ".
// Phải nạp TRƯỚC các file dữ liệu (đặt trong data-before của index.html).
(function () {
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
  ];

  const guessField = (name, fallback) => {
    const key = name.toUpperCase().replace(/[-_]+/g, " ").replace(/\s+\d+$/, "").trim();
    const hit = RULES.find(([re]) => re.test(key));
    return hit ? hit[1] : fallback;
  };

  // raw: chuỗi nhiều dòng; opts.field: lĩnh vực mặc định khi không đoán được
  window.addOther = function (raw, opts) {
    window.PRODUCTS ||= [];
    const fallback = (opts && opts.field) || "Khác";

    String(raw || "")
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter((s) => /^(https?:\/\/|assets\/)/i.test(s))
      .forEach((line, i) => {
        const [url, manual] = line.split(/\s+\|\s+/);
        let file = decodeURIComponent(url.split("/").pop().split("?")[0]);
        // ảnh local có dạng <mã ibb>-<tên gốc>.webp: bỏ mã ibb để đoán lĩnh vực cho đúng
        if (/^assets\//i.test(url)) file = file.replace(/^[^-]+-/, "");
        const base = file.replace(/\.[a-z0-9]+$/i, "").replace(/[-_]+/g, " ").trim();
        const field = (manual || "").trim() || guessField(base, fallback);

        window.PRODUCTS.push({
          name: base || "Other " + (i + 1),
          img: url,
          label: "Other",
          field,
          industry: field,
          price: 0,
          isNew: 0,
          fit: "",
          kind: "other",
          detail: {},
        });
      });
  };
})();