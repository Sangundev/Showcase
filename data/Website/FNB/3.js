// website fnb 3 - Chái Nhà Xanh
(function () {
const FIGMA_URL = "https://www.figma.com/proto/38DHneETDcdUeVzhL1fvFe/amthuc_nguyenthihien_1040525_t7?node-id=355-2&t=f3Hio9XilibiyjwF-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=355%3A2";
const FIGMA_IMG = "assets/img/website/Pz4fLHHS-Open-in-Figma.webp";

window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-fnb-3",
  file: "website-fnb-3",
  name: "Chái Nhà Xanh - Website Nhà Hàng Chay",
  imgs: [
    "assets/img/website/PZFPYSsm-Fn-B-vegetarian-restaurant-main.webp",
    "assets/img/website/0ySxgcDv-Fn-B-vegetarian-restaurant-main1.webp"
  ],
  price: 0,
  color: "#7a4a22",
  dots: ["#7a4a22"],
  isNew: 1,
  kind: "case",
  brand: "Chái Nhà Xanh",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Food & Beverage",
  year: "2025",

  // Link Figma ở cấp sản phẩm (phòng khi renderer đọc ở đây)
  figma: FIGMA_URL,
  figmaUrl: FIGMA_URL,
  figmaImg: FIGMA_IMG,

  detail: {
    popup: true,
    eyebrow: "CASE 15 · WEB DESIGN · FOOD & BEVERAGE",
    title: "Chái Nhà Xanh",
    lead: "Website ấm áp, mộc mạc, khiến các món chay trông đậm đà và hấp dẫn như một bữa cơm trong căn nhà miền quê.",
    desc: "Thiết kế website cho Chái Nhà Xanh: nhận diện nâu đất và vàng nghệ, khu vực giới thiệu thực đơn và luồng đặt bàn đơn giản, thiết kế ưu tiên mobile.",
    meta: [
      { k: "Vai trò", v: "UI/UX Designer" },
      { k: "Thời gian", v: "2025" }
    ],
    hero: "assets/img/website/7xWj6y10-Fn-B-vegetarian-restaurant-brand.webp",

    // Link Figma ở cấp detail
    figma: FIGMA_URL,
    figmaUrl: FIGMA_URL,
    figmaImg: FIGMA_IMG,

    duo: {
      src: "assets/duo/index.html",
      outer: "assets/img/website/YBnH9PVP-Fn-B-vegetarian-restaurant-outer.webp",
      inner: "assets/img/website/SwyBRpQz-Fn-B-vegetarian-restaurant-inner.webp",
      portrait: "assets/img/website/SwyBRpQz-Fn-B-vegetarian-restaurant-inner.webp",
      seated: "assets/img/website/SwyBRpQz-Fn-B-vegetarian-restaurant-inner.webp",
      standing: "assets/img/website/gFJr9WGP-Fn-B-vegetarian-restaurant-system.webp",
      durability: "assets/img/website/7xWj6y10-Fn-B-vegetarian-restaurant-brand.webp",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Chái Nhà Xanh thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner không gian quán, thực đơn món chay và form đặt bàn trong một màn hình.",
        portrait: "Cầm dọc như một cuốn thực đơn: bố cục thu gọn như trên tablet, món ăn và không gian quán cuộn dọc dễ đọc.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, tiêu đề lớn, nút đặt bàn ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem thực đơn và hình ảnh món chay ở góc nhìn thoải mái, như đang cầm menu ngay tại quán.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện như một tấm menu đặt trên bàn: bảng màu nâu, vàng và kiểu chữ nhìn rõ từ xa.",
        durability: "Nâu đất, vàng nghệ và kem đào được dùng nhất quán trên mọi màn hình, từ logo chữ đến ảnh món ăn và form đặt bàn."
      },
      figma: FIGMA_URL,
      figmaUrl: FIGMA_URL,
      figmaImg: FIGMA_IMG
    },

    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Bối cảnh & Thách thức",
        title: "Một ngôi nhà chay mang cảm giác thân quen, website phải chuyển tải được điều đó",
        text: "Chái Nhà Xanh phục vụ các món chay trong một không gian mộc mạc, ấm áp. Website cần cho thấy quán, các món ăn và địa chỉ, để người xem muốn đặt bàn.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Món chay phải trông đậm đà và hấp dẫn, không được nhạt nhòa" },
              { n: "02", t: "Cảm giác thân quen của ngôi nhà miền quê rất khó truyền tải qua màn hình" },
              { n: "03", t: "Quán mới cần để khách tìm thấy địa chỉ và đặt bàn thật nhanh" },
              { n: "04", t: "Người xem cần được dẫn đến một hành động duy nhất: đặt bàn" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Phân tích",
        title: "Từ hành trình của người xem, tìm ra điểm dễ rời đi",
        text: "Nhìn từ lúc vào trang đến lúc đặt bàn, có vài điểm người xem thường dừng lại.",
        blocks: [
          { type: "callout", text: "Nút thắt lớn nhất: người xem phải thấy được không gian quán, các món đặc trưng và địa chỉ ngay ở màn hình đầu tiên." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Vào trang",        d: "Tìm kiếm · mạng xã hội · bản đồ",  c: 2, r: 1 },
              { id: "b", t: "Màn hình đầu",     d: "Logo · ảnh không gian · địa chỉ",  c: 2, r: 2 },
              { id: "c", t: "Xem thực đơn",     d: "Món ăn · hình ảnh",                c: 1, r: 3 },
              { id: "d", t: "Xem không gian",   d: "Nội thất · câu chuyện · giờ mở",   c: 3, r: 3 },
              { id: "e", t: "Đặt bàn",          d: "Form đặt bàn · chỉ đường",         c: 2, r: 4, hl: true }
            ],
            edges: [
              ["a", "b"], ["b", "c"], ["b", "d"], ["c", "e"], ["d", "e"]
            ]
          }
        ]
      },

      /* ---------- 03 ---------- */
      {
        label: "Hệ thống thương hiệu",
        title: "Nâu đất cùng vàng nghệ, dùng đồng nhất trên mọi màn hình",
        text: "Nhận diện bám theo cảm giác mộc mạc của nhà hàng: nâu đậm cho sự ấm áp, vàng nghệ gợi cảm giác thèm ăn và kem đào cho sự bình yên. Logo chữ có chân đậm nét cùng một hệ chữ rõ ràng giúp tiêu đề và thực đơn dễ đọc.",
        blocks: [
          { type: "image", src: "assets/img/website/gFJr9WGP-Fn-B-vegetarian-restaurant-system.webp", alt: "Hệ thống màu sắc và kiểu chữ" },
          {
            type: "chips",
            items: [
              { v: "Nâu đất tạo không khí ấm áp, tự nhiên" },
              { v: "Vàng nghệ gợi cảm giác thèm ăn và dùng cho hành động chính" },
              { v: "Nền kem đào để ảnh món ăn nổi bật" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Thiết kế giao diện",
        title: "Để màn hình đầu tiên thể hiện không gian quán, món ăn và form đặt bàn",
        text: "Bố cục được dựng theo ba bước: banner kể câu chuyện nhà hàng, thực đơn với ảnh món ăn đậm đà, và một form đặt bàn đơn giản.",
        blocks: [
          {
            type: "module",
            tag: "Bước 1",
            title: "Banner với không gian quán và câu chuyện thương hiệu",
            text: "Một bức ảnh món ăn hình tròn, logo và địa chỉ cho người xem biết quán mang không khí thế nào trước khi đọc bất kỳ chữ nào.",
            chips: [
              { k: "Trước", v: "Địa chỉ nằm tận cuối trang" },
              { k: "Sau", v: "Logo và địa chỉ ngay màn hình đầu" },
              { k: "Kết quả", v: "Dễ tìm đến quán hơn" }
            ],
            img: "assets/img/website/YBnH9PVP-Fn-B-vegetarian-restaurant-outer.webp"
          },
          {
            type: "module",
            tag: "Bước 2",
            title: "Thực đơn với ảnh món ăn thật",
            text: "Các món được trình bày bằng ảnh lớn trên nền ấm kèm tên ngắn gọn, để món chay trông đậm đà và dễ lướt xem.",
            chips: [
              { k: "Trước", v: "Thực đơn chỉ có chữ" },
              { k: "Sau", v: "Ảnh kèm tên ngắn gọn" },
              { k: "Kết quả", v: "Hấp dẫn hơn và dễ lướt xem hơn" }
            ],
            img: "assets/img/website/7xWj6y10-Fn-B-vegetarian-restaurant-brand.webp"
          },
          {
            type: "module",
            tag: "Bước 3",
            title: "Form đặt bàn đơn giản",
            text: "Một form ngắn với vài trường và một nút rõ ràng cho phép khách đặt bàn ngay trên trang mà không cần rời đi.",
            chips: [
              { k: "Trước", v: "Chỉ đặt bàn qua điện thoại" },
              { k: "Sau", v: "Form ngắn ngay trên trang" },
              { k: "Kết quả", v: "Đặt bàn dễ hơn" }
            ],
            img: "assets/img/website/SwyBRpQz-Fn-B-vegetarian-restaurant-inner.webp"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Quy trình & Kết quả",
        title: "Quy trình thiết kế rõ ràng cho một website nhà hàng",
        text: "Từ dự án này, quy trình đi từ cảm nhận thương hiệu đến hành động của người xem, và có thể dùng lại cho các website ăn uống tiếp theo.",
        blocks: [
          {
            type: "flow",
            items: ["Hiểu thương hiệu", "User flow & wireframe", "Thiết kế giao diện", "Kiểm tra trên mọi thiết bị", "Liên tục cải thiện"]
          },
          {
            type: "metrics",
            items: [
              { k: "Màu chủ đạo", v: "3", d: "Nâu, vàng nghệ và kem đào, dùng trên mọi màn hình" },
              { k: "Hành động chính", v: "2", d: "Xem thực đơn hoặc đặt bàn" }
            ]
          },
          { type: "image", src: "assets/img/website/0ySxgcDv-Fn-B-vegetarian-restaurant-main1.webp", alt: "Kết quả cuối cùng" }
        ]
      }
    ],

    contact: {
      email: "nguyenngocsang1682@email.com",
      chatLabel: "Zalo",
      chat: "037 405 9466",
      cv: "https://drive.google.com/file/d/1FMXgmO621BJzMf6jBqnUB1yMAn4HtWCn/view"
    }
  }
});
})();