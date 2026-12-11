// app 2 - Zalo Mini App Ẩm thực (Meou) & Thinh

// Danh sách ảnh
const MEOU_IMG = {
  cover: "assets/img/mobile/amthuc_meou.png",   // ảnh dọc (QR + điện thoại)
  banner: "assets/img/mobile/amthuc_meou1.png", // ảnh ngang (giới thiệu)
};

const THINH_IMG = {
  cover: "assets/img/mobile/Amthuc_thinh.png",
  banner: "assets/img/mobile/Amthuc_thinh1.png",
};

window.PRODUCTS = window.PRODUCTS || [];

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

 
});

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

  detail: {
    // TODO: dán cấu trúc detail giống 1.js rồi thay ảnh bằng THINH_IMG.banner
  },
});