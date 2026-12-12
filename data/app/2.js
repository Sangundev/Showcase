// app 2 - Zalo Mini App (Meou, Thinh và các app Miniai / Digibrid khác)
// Mỗi app có 2 field để chỉnh nhanh:
//   company: "Miniai" | "Digibrid"   (công ty làm dự án)
//   year:    "2023" | "2024"         (hiện trên thẻ: "2023 · lĩnh vực")

(() => {
// ==================== DANH SÁCH ẢNH ====================
const IMG_DIR = "assets/img/Miniapp/";

const MEOU_IMG = {
  cover: IMG_DIR + "amthuc_meou.webp",   // ảnh dọc (QR + điện thoại)
  banner: IMG_DIR + "amthuc_meou1.webp", // ảnh ngang (giới thiệu)
};

// 2 dự án ẩm thực khác (cặp ảnh -1 và -2)
const AMTHUC2_IMG = {
  cover: IMG_DIR + "amthuc_meou-1.webp",
  banner: IMG_DIR + "amthuc_meou1-1.webp",
};

const AMTHUC3_IMG = {
  cover: IMG_DIR + "amthuc_meou-2.webp",
  banner: IMG_DIR + "amthuc_meou1-2.webp",
};

const THINH_IMG = {
  cover: IMG_DIR + "Amthuc_thinh.webp",
  banner: IMG_DIR + "Amthuc_thinh1.webp",
};

const BEPNHAN_IMG = {
  cover: IMG_DIR + "Bep-Nhan.webp",
  banner: IMG_DIR + "Bep-Nhan1.webp",
};

const COCAY_IMG = {
  cover: IMG_DIR + "Co-cay-hoa-la.webp",
  banner: IMG_DIR + "Co-cay-hoa-la1.webp",
};

const DUCHOA_IMG = {
  cover: IMG_DIR + "Duc-hoa-spa.webp",
  banner: IMG_DIR + "Duc-hoa-spa1.webp",
};

const MEKONG_IMG = {
  cover: IMG_DIR + "Mekong.webp",
  banner: IMG_DIR + "Mekong1.webp",
};

const NERMAN_IMG = {
  cover: IMG_DIR + "NERMAN.webp",
  banner: IMG_DIR + "NERMAN1.webp",
};

const NHAKHOA_IMG = {
  cover: IMG_DIR + "Nha-khoa-Viet-My.webp",
  banner: IMG_DIR + "Nha-khoa-Viet-My1.webp",
};

const TBMOBILE_IMG = {
  cover: IMG_DIR + "TB-Mobile.webp",
  banner: IMG_DIR + "TB-Mobile1.webp",
};

const YADEA_IMG = {
  cover: IMG_DIR + "Yadea.webp",
  banner: IMG_DIR + "Yadea1.webp",
};

// Chỉ có 1 file mỗi loại, chưa rõ thuộc app nào (chưa push ra trang)
const AI_IMG = {
  cover: IMG_DIR + "Ai.png",
};

const COLOR_IMG = {
  banner: IMG_DIR + "Color.png",
};

// ==================== SẢN PHẨM ====================
window.PRODUCTS = window.PRODUCTS || [];

// ---------- Meou ----------
window.PRODUCTS.push({
  id: "app-zalo-meou",
  file: "zalo-meou",
  name: "Meou - Zalo Mini App Ẩm thực",
  imgs: [MEOU_IMG.cover],
  popupImg: MEOU_IMG.banner,
  price: 0,
  color: "#1c3df0",
  dots: ["#1c3df0", "#ffffff"],
  isNew: 1,
  kind: "case",
  brand: "Meou",
  fit: "Zalo Mini App",
  label: "App design",
  field: "F&B / Thương mại",
  company: "Digibrid", // ảnh Meou có logo DigiBird
  year: "2024",        // TODO: kiểm tra lại
});

// ---------- Thinh ----------
window.PRODUCTS.push({
  id: "app-zalo-thinh",
  file: "zalo-thinh",
  name: "Thinh - QR Ordering App",
  imgs: [THINH_IMG.cover],
  popupImg: THINH_IMG.banner,
  price: 0,
  color: "#b3141f",
  dots: ["#b3141f", "#ffffff"],
  isNew: 1,
  kind: "case",
  brand: "Thinh",
  fit: "Zalo Mini App",
  label: "App design",
  field: "F&B / Cocktail",
  company: "Digibrid", // TODO: kiểm tra lại
  year: "2024",        // TODO: kiểm tra lại

  detail: {
    // TODO: dán cấu trúc detail giống 1.js rồi thay ảnh bằng THINH_IMG.banner
  },
});

// ---------- Các app còn lại ----------
// TODO: sửa name / color / field / company / year cho đúng từng app (mình điền tạm)
const MINIAPP_LIST = [
  {
    id: "app-zalo-amthuc-2",
    file: "zalo-amthuc-2",
    name: "Ẩm thực 2 - Zalo Mini App", // TODO: đổi tên đúng
    img: AMTHUC2_IMG,
    color: "#1c3df0",
    brand: "Ẩm thực 2",               // TODO: đổi tên đúng
    field: "F&B / Thương mại",
    company: "Digibrid",
    year: "2024",
  },
  {
    id: "app-zalo-amthuc-3",
    file: "zalo-amthuc-3",
    name: "Ẩm thực 3 - Zalo Mini App", // TODO: đổi tên đúng
    img: AMTHUC3_IMG,
    color: "#1c3df0",
    brand: "Ẩm thực 3",               // TODO: đổi tên đúng
    field: "F&B / Thương mại",
    company: "Digibrid",
    year: "2024",
  },
  {
    id: "app-zalo-bepnhan",
    file: "zalo-bep-nhan",
    name: "Bếp Nhàn - Zalo Mini App",
    img: BEPNHAN_IMG,
    color: "#d9822b",
    brand: "Bếp Nhàn",
    field: "F&B / Nhà hàng",
    company: "Miniai",
    year: "2024",
  },
  {
    id: "app-zalo-cocay",
    file: "zalo-co-cay-hoa-la",
    name: "Cỏ cây hoa lá - Zalo Mini App",
    img: COCAY_IMG,
    color: "#2e8b57",
    brand: "Cỏ cây hoa lá",
    field: "Thương mại / Cây cảnh",
    company: "Miniai",
    year: "2024",
  },
  {
    id: "app-zalo-duchoa",
    file: "zalo-duc-hoa-spa",
    name: "Đức Hòa Spa - Zalo Mini App",
    img: DUCHOA_IMG,
    color: "#a05a8c",
    brand: "Đức Hòa Spa",
    field: "Spa / Làm đẹp",
    company: "Miniai",
    year: "2024",
  },
  {
    id: "app-zalo-mekong",
    file: "zalo-mekong",
    name: "Mekong - Zalo Mini App",
    img: MEKONG_IMG,
    color: "#1f7a8c",
    brand: "Mekong",
    field: "Thương mại",
    company: "Miniai",
    year: "2024",
  },
  {
    id: "app-zalo-nerman",
    file: "zalo-nerman",
    name: "NERMAN - Zalo Mini App",
    img: NERMAN_IMG,
    color: "#222222",
    brand: "NERMAN",
    field: "Thương mại",
    company: "Miniai",
    year: "2024",
  },
  {
    id: "app-zalo-nhakhoa",
    file: "zalo-nha-khoa-viet-my",
    name: "Nha khoa Việt Mỹ - Zalo Mini App",
    img: NHAKHOA_IMG,
    color: "#1c8fd6",
    brand: "Nha khoa Việt Mỹ",
    field: "Y tế / Nha khoa",
    company: "Miniai",
    year: "2024",
  },
  {
    id: "app-zalo-tbmobile",
    file: "zalo-tb-mobile",
    name: "TB Mobile - Zalo Mini App",
    img: TBMOBILE_IMG,
    color: "#e53935",
    brand: "TB Mobile",
    field: "Bán lẻ / Điện thoại",
    company: "Miniai",
    year: "2024",
  },
  {
    id: "app-zalo-yadea",
    file: "zalo-yadea",
    name: "Yadea - Zalo Mini App",
    img: YADEA_IMG,
    color: "#00a651",
    brand: "Yadea",
    field: "Thương mại / Xe điện",
    company: "Miniai",
    year: "2024",
  },
];

MINIAPP_LIST.forEach(function (app) {
  window.PRODUCTS.push({
    id: app.id,
    file: app.file,
    name: app.name,
    imgs: [app.img.cover],
    popupImg: app.img.banner,
    price: 0,
    color: app.color,
    dots: [app.color, "#ffffff"],
    isNew: 1,
    kind: "case",
    brand: app.brand,
    fit: "Zalo Mini App",
    label: "App design",
    field: app.field,
    company: app.company,
    year: app.year,
  });
});

// Lĩnh vực hiển thị ở footer + bộ lọc "Lĩnh Vực" (dùng đúng tên như các website)
// TODO: kiểm tra lại Mekong, NERMAN (mình điền tạm)
const INDUSTRY = {
  "app-zalo-Tmark (Miniai)": "Bán Lẻ", // dự án này nằm trong 1.js
  "app-zalo-meou": "Ẩm Thực (F&B)",
  "app-zalo-thinh": "Ẩm Thực (F&B)",
  "app-zalo-amthuc-2": "Ẩm Thực (F&B)",
  "app-zalo-amthuc-3": "Ẩm Thực (F&B)",
  "app-zalo-bepnhan": "Ẩm Thực (F&B)",
  "app-zalo-duchoa": "Làm Đẹp & Sức Khỏe",
  "app-zalo-nhakhoa": "Làm Đẹp & Sức Khỏe",
  "app-zalo-cocay": "Bán Lẻ",
  "app-zalo-mekong": "Bán Lẻ",
  "app-zalo-nerman": "Bán Lẻ",
  "app-zalo-tbmobile": "Bán Lẻ",
  "app-zalo-yadea": "Bán Lẻ",
};
window.PRODUCTS.forEach((p) => {
  if (INDUSTRY[p.id]) p.industry = INDUSTRY[p.id];
});
})();