// website fnb 6 - YeeTea Milk Tea
(function () {
const FIGMA_URL = "https://www.figma.com/proto/QuAlx7LVVjPdC3DEoJ7Mgp/trasua_vothihanhvi_1653524_t11_lt?node-id=13-411&t=F5E4lYxh1LOHWYxJ-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=13%3A411";
const FIGMA_IMG = "assets/img/website/Pz4fLHHS-Open-in-Figma.webp";

window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-fnb-6",
  file: "website-fnb-6",
  name: "YeeTea - Website Trà Sữa",
  imgs: [
    "assets/img/website/1GXHCLgZ-Fn-B-Milk-tea-drinks-main.webp",
    "assets/img/website/pvSTRkHB-Fn-B-Milk-tea-drinks-main1.webp"
  ],
  price: 0,
  color: "#2a5db0",
  dots: ["#2a5db0", "#8fb8f0"],
  isNew: 1,
  kind: "case",
  brand: "YeeTea",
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
    eyebrow: "CASE 22 · WEB DESIGN · FOOD & BEVERAGE",
    title: "YeeTea",
    lead: "Website xanh tươi mát, vui nhộn, khiến trà sữa trông thật chất và dễ chọn.",
    desc: "Thiết kế website cho trà sữa YeeTea: nhận diện xanh dương cùng linh vật thân thiện, thực đơn có ảnh món nước theo nhóm và luồng chọn món rồi đăng ký nhận ưu đãi đơn giản, thiết kế ưu tiên mobile.",
    meta: [
      { k: "Vai trò", v: "UI/UX Designer" },
      { k: "Thời gian", v: "2025" }
    ],
    hero: "assets/img/website/rKP0LCSR-Fn-B-Milk-tea-drinks-brand.webp",

    // Link Figma ở cấp detail
    figma: FIGMA_URL,
    figmaUrl: FIGMA_URL,
    figmaImg: FIGMA_IMG,

    duo: {
      src: "assets/duo/index.html",
      outer: "assets/img/website/KckqMWLf-Fn-B-Milk-tea-drinks-outer.webp",
      inner: "assets/img/website/h1JGWPVc-Fn-B-Milk-tea-drinks-inner.webp",
      portrait: "assets/img/website/h1JGWPVc-Fn-B-Milk-tea-drinks-inner.webp",
      seated: "assets/img/website/h1JGWPVc-Fn-B-Milk-tea-drinks-inner.webp",
      standing: "assets/img/website/Gf58c9q9-Fn-B-Milk-tea-drinks-system.webp",
      durability: "assets/img/website/rKP0LCSR-Fn-B-Milk-tea-drinks-brand.webp",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website YeeTea thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner ly trà sữa, thực đơn theo nhóm món và ô đăng ký nhận tin trong một màn hình.",
        portrait: "Cầm dọc như một tấm menu trà sữa: bố cục thu gọn như trên tablet, các món nước cuộn dọc dễ đọc.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, ly trà nổi bật và nút khám phá thực đơn ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem hình ảnh món nước ở góc nhìn thoải mái, như đang chọn món cùng bạn bè.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu xanh dương, kiểu chữ và logo YeeTea nhìn rõ từ xa.",
        durability: "Xanh dương từ logo YeeTea được dùng nhất quán trên mọi màn hình, từ banner đến thẻ món nước và nút khám phá."
      },
      figma: FIGMA_URL,
      figmaUrl: FIGMA_URL,
      figmaImg: FIGMA_IMG
    },

    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Bối cảnh & Thách thức",
        title: "Một thương hiệu trà sữa tràn niềm vui, website phải tươi mát như chính ly nước",
        text: "YeeTea phục vụ trà sữa và đồ uống trái cây cho giới trẻ. Website cần cho thấy những ly nước nhiều màu sắc, giữ được cá tính thân thiện của thương hiệu và giúp việc chọn món thật nhanh.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Độ tươi mát và màu sắc của ly nước rất khó truyền tải qua màn hình" },
              { n: "02", t: "Nhiều món và nhiều loại topping dễ khiến thực đơn dài và khó chọn" },
              { n: "03", t: "Khách trẻ mong đợi một thương hiệu vui nhộn, không chỉ là bảng giá khô khan" },
              { n: "04", t: "Người xem cần được dẫn đến một hành động duy nhất: chọn món và ghé quán" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Phân tích",
        title: "Từ hành trình của khách, tìm ra điểm khách dễ rời đi",
        text: "Nhìn từ lúc khách vào trang đến lúc chọn món, có vài điểm khách thường dừng lại.",
        blocks: [
          { type: "callout", text: "Nút thắt lớn nhất: khách phải thấy được thương hiệu, một ly nước hấp dẫn và lối vào thực đơn ngay ở màn hình đầu tiên." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Vào trang",          d: "Tìm kiếm · mạng xã hội · sự kiện",     c: 2, r: 1 },
              { id: "b", t: "Màn hình đầu",       d: "Logo · ly nước chính · nút khám phá",  c: 2, r: 2 },
              { id: "c", t: "Xem thực đơn",       d: "Nhóm món · hình ảnh · giá",            c: 1, r: 3 },
              { id: "d", t: "Làm quen thương hiệu", d: "Linh vật · đội ngũ · khuyến mãi",    c: 3, r: 3 },
              { id: "e", t: "Gọi món / theo dõi", d: "Gọi món · đăng ký nhận tin",           c: 2, r: 4, hl: true }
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
        title: "Xanh dương tươi mát cùng các sắc nhạt nhẹ nhàng, dùng đồng nhất trên mọi màn hình",
        text: "Nhận diện phát triển từ logo YeeTea: xanh dương tự tin cho sự tươi mát và tin cậy, các sắc xanh nhạt cho cảm giác mát lành, thoáng đãng, cùng nền trắng sạch để ảnh ly nước nhiều màu luôn là tâm điểm. Một hệ chữ đậm nét giúp tên món và giá dễ đọc.",
        blocks: [
          { type: "image", src: "assets/img/website/Gf58c9q9-Fn-B-Milk-tea-drinks-system.webp", alt: "Hệ thống màu sắc và kiểu chữ" },
          {
            type: "chips",
            items: [
              { v: "Xanh dương tạo sự tươi mát và tin cậy" },
              { v: "Các sắc nhạt tạo cảm giác mát lành, thoáng đãng" },
              { v: "Nền trắng để ảnh ly nước nổi bật" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Thiết kế giao diện",
        title: "Để màn hình đầu tiên thể hiện thương hiệu, món nước và lối khám phá",
        text: "Bố cục được dựng theo ba bước: banner với ly nước chính và nút khám phá rõ ràng, lưới thực đơn với ảnh món nước thật, và một phần thân thiện giới thiệu linh vật cùng đội ngũ.",
        blocks: [
          {
            type: "module",
            tag: "Bước 1",
            title: "Banner với ly nước chính",
            text: "Ảnh lớn một ly trà sữa tung tóe trên nền xanh nhạt cho người xem biết thương hiệu là gì trước khi đọc bất kỳ chữ nào.",
            chips: [
              { k: "Trước", v: "Ảnh món nước lẫn trong thực đơn" },
              { k: "Sau", v: "Ly nước chính ngay màn hình đầu" },
              { k: "Kết quả", v: "Cảm giác thèm uống có ngay" }
            ],
            img: "assets/img/website/KckqMWLf-Fn-B-Milk-tea-drinks-outer.webp"
          },
          {
            type: "module",
            tag: "Bước 2",
            title: "Lưới thực đơn với ảnh món nước thật",
            text: "Các món nằm trong thẻ gọn gàng kèm ảnh, tên ngắn và giá, nhóm theo danh mục, để khách so sánh và chọn thật nhanh.",
            chips: [
              { k: "Trước", v: "Bảng menu chỉ có chữ" },
              { k: "Sau", v: "Thẻ ảnh kèm giá" },
              { k: "Kết quả", v: "Hấp dẫn hơn và dễ lướt xem hơn" }
            ],
            img: "assets/img/website/h1JGWPVc-Fn-B-Milk-tea-drinks-inner.webp"
          },
          {
            type: "module",
            tag: "Bước 3",
            title: "Phần thân thiện với linh vật và đội ngũ",
            text: "Ảnh đội ngũ thật cùng linh vật YeeTea và banner sự kiện mang đến cho thương hiệu một gương mặt gần gũi, mời người xem khám phá thêm.",
            chips: [
              { k: "Trước", v: "Câu chuyện thương hiệu chỉ là chữ" },
              { k: "Sau", v: "Ảnh đội ngũ cùng linh vật" },
              { k: "Kết quả", v: "Thương hiệu ấm áp và dễ nhớ hơn" }
            ],
            img: "assets/img/website/rKP0LCSR-Fn-B-Milk-tea-drinks-brand.webp"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Quy trình & Kết quả",
        title: "Quy trình thiết kế rõ ràng cho một website trà sữa",
        text: "Từ dự án này, quy trình đi từ cảm nhận thương hiệu đến hành động của khách, và có thể dùng lại cho các website ăn uống tiếp theo.",
        blocks: [
          {
            type: "flow",
            items: ["Hiểu thương hiệu", "User flow & wireframe", "Thiết kế giao diện", "Kiểm tra trên mọi thiết bị", "Liên tục cải thiện"]
          },
          {
            type: "metrics",
            items: [
              { k: "Màu chủ đạo", v: "3", d: "Xanh dương, xanh nhạt và trắng, dùng trên mọi màn hình" },
              { k: "Hành động chính", v: "2", d: "Khám phá thực đơn hoặc đăng ký nhận tin" }
            ]
          },
          { type: "image", src: "assets/img/website/pvSTRkHB-Fn-B-Milk-tea-drinks-main1.webp", alt: "Kết quả cuối cùng" }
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