// website fnb 4 - Seoul One
(function () {
const FIGMA_URL = "https://www.figma.com/proto/9c7VeJNtJOMW0tsANN3Tf3/amthuc_ledinhtoan_0892625_t7?node-id=3676-1704&t=4WLOrHxImc1GU2FA-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3676%3A1704";
const FIGMA_IMG = "assets/img/website/Pz4fLHHS-Open-in-Figma.webp";

window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-fnb-4",
  file: "website-fnb-4",
  name: "Seoul One - Website Mì Cay Hàn Quốc",
  imgs: [
    "assets/img/website/Z1RWDBzx-Fn-B-Fast-Food-main.webp",
    "assets/img/website/wrhfWzgx-Fn-B-Fast-Food-main1.webp"
  ],
  price: 0,
  color: "#d7191f",
  dots: ["#d7191f"],
  isNew: 1,
  kind: "case",
  brand: "Seoul One",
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
    eyebrow: "CASE 16 · WEB DESIGN · FOOD & BEVERAGE",
    title: "Seoul One",
    lead: "Website đậm chất, rực lửa, khiến món mì cay Hàn Quốc trông nóng hổi, vui nhộn và dễ gọi.",
    desc: "Thiết kế website cho Seoul One: nhận diện đỏ và vàng, thực đơn theo cấp độ cay cùng luồng tìm kiếm và gọi món đơn giản, thiết kế ưu tiên mobile.",
    meta: [
      { k: "Vai trò", v: "UI/UX Designer" },
      { k: "Thời gian", v: "2025" }
    ],
    hero: "assets/img/website/nq3Xjn9R-Fn-B-Fast-Food-brand.webp",

    // Link Figma ở cấp detail
    figma: FIGMA_URL,
    figmaUrl: FIGMA_URL,
    figmaImg: FIGMA_IMG,

    duo: {
      src: "assets/duo/index.html",
      outer: "assets/img/website/zVWNkLfb-Fn-B-Fast-Food-outer.webp",
      inner: "assets/img/website/qM129twj-Fn-B-Fast-Food-inner.webp",
      portrait: "assets/img/website/qM129twj-Fn-B-Fast-Food-inner.webp",
      seated: "assets/img/website/qM129twj-Fn-B-Fast-Food-inner.webp",
      standing: "assets/img/website/XrRdstpH-Fn-B-Fast-Food-system.webp",
      durability: "assets/img/website/nq3Xjn9R-Fn-B-Fast-Food-brand.webp",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Seoul One thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner món nóng, thực đơn mì cay và danh sách chi nhánh trong một màn hình.",
        portrait: "Cầm dọc như một cuốn thực đơn: bố cục thu gọn như trên tablet, các món mì cay cuộn dọc dễ đọc.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, ô tìm kiếm lớn, nút gọi món ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem thực đơn và hình ảnh món ăn ở góc nhìn thoải mái, như đang cầm menu ngay tại quán.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện như một tấm menu đặt trên bàn: bảng màu đỏ, vàng và kiểu chữ nhìn rõ từ xa.",
        durability: "Đỏ lửa và vàng từ logo Seoul One được dùng nhất quán trên mọi màn hình, từ banner đến thẻ món ăn và ô tìm kiếm."
      },
      figma: FIGMA_URL,
      figmaUrl: FIGMA_URL,
      figmaImg: FIGMA_IMG
    },

    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Bối cảnh & Thách thức",
        title: "Một thương hiệu mì cay tràn năng lượng, website phải nóng bỏng như chính món ăn",
        text: "Seoul One phục vụ mì cay Hàn Quốc với bảy cấp độ cay. Website cần cho thấy các món ăn, hệ thống chi nhánh và cá tính vui nhộn của thương hiệu, đồng thời giúp việc gọi món thật nhanh.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Độ nóng và năng lượng của món ăn rất khó truyền tải qua màn hình" },
              { n: "02", t: "Nhiều món và nhiều cấp độ cay dễ khiến thực đơn dài và khó chọn" },
              { n: "03", t: "Khách cần tìm chi nhánh gần nhất và hotline thật nhanh" },
              { n: "04", t: "Người xem cần được dẫn đến một hành động duy nhất: chọn món và gọi" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Phân tích",
        title: "Từ hành trình của khách, tìm ra điểm khách dễ rời đi",
        text: "Nhìn từ lúc khách vào trang đến lúc gọi món, có vài điểm khách thường dừng lại.",
        blocks: [
          { type: "callout", text: "Nút thắt lớn nhất: khách phải thấy được thương hiệu, các món đặc trưng và cách tìm món trong thực đơn ngay ở màn hình đầu tiên." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Vào trang",        d: "Tìm kiếm · mạng xã hội · bản đồ",   c: 2, r: 1 },
              { id: "b", t: "Màn hình đầu",     d: "Logo · món nóng · ô tìm kiếm",      c: 2, r: 2 },
              { id: "c", t: "Xem thực đơn",     d: "Mì cay · lẩu · hình ảnh",           c: 1, r: 3 },
              { id: "d", t: "Tìm chi nhánh",    d: "Địa chỉ · hotline",                 c: 3, r: 3 },
              { id: "e", t: "Gọi món / gọi",    d: "Nút gọi món · hotline",             c: 2, r: 4, hl: true }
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
        title: "Đỏ lửa cùng vàng rực nắng, dùng đồng nhất trên mọi màn hình",
        text: "Nhận diện phát triển từ chú linh vật vui nhộn của Seoul One: đỏ rực cho độ nóng và cảm giác thèm ăn, vàng cho niềm vui và năng lượng, cùng nền kem ấm để ảnh món ăn luôn là tâm điểm. Một hệ chữ đậm nét giúp tên món và giá dễ đọc.",
        blocks: [
          { type: "image", src: "assets/img/website/XrRdstpH-Fn-B-Fast-Food-system.webp", alt: "Hệ thống màu sắc và kiểu chữ" },
          {
            type: "chips",
            items: [
              { v: "Đỏ gợi độ nóng và cảm giác thèm ăn" },
              { v: "Vàng tạo năng lượng và điểm nhấn" },
              { v: "Nền kem để ảnh món ăn nổi bật" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Thiết kế giao diện",
        title: "Để màn hình đầu tiên thể hiện thương hiệu, món ăn và cách tìm món",
        text: "Bố cục được dựng theo ba bước: banner với món nóng và linh vật, thanh tìm kiếm kèm các danh mục nhanh, và lưới thực đơn với ảnh món ăn thật.",
        blocks: [
          {
            type: "module",
            tag: "Bước 1",
            title: "Banner với món nóng và linh vật",
            text: "Ảnh lớn nồi lẩu nghi ngút khói, nền đỏ và chú linh vật vui nhộn cho người xem biết thương hiệu là gì trước khi đọc bất kỳ chữ nào.",
            chips: [
              { k: "Trước", v: "Ảnh món ăn lẫn trong thực đơn" },
              { k: "Sau", v: "Món chủ lực ngay màn hình đầu" },
              { k: "Kết quả", v: "Cảm giác thèm ăn có ngay" }
            ],
            img: "assets/img/website/nq3Xjn9R-Fn-B-Fast-Food-brand.webp"
          },
          {
            type: "module",
            tag: "Bước 2",
            title: "Thanh tìm kiếm kèm danh mục nhanh",
            text: "Thanh tìm kiếm lớn cùng các nút danh mục như mì cay kim chi và lẩu Thái giúp khách đến thẳng món mình muốn.",
            chips: [
              { k: "Trước", v: "Phải cuộn dài để tìm món" },
              { k: "Sau", v: "Tìm kiếm và danh mục nhanh" },
              { k: "Kết quả", v: "Tìm món nhanh hơn" }
            ],
            img: "assets/img/website/zVWNkLfb-Fn-B-Fast-Food-outer.webp"
          },
          {
            type: "module",
            tag: "Bước 3",
            title: "Lưới thực đơn với ảnh món ăn thật",
            text: "Các món nằm trong thẻ gọn gàng trên nền đỏ, mỗi thẻ có ảnh, tên ngắn và giá, để khách so sánh và chọn thật nhanh.",
            chips: [
              { k: "Trước", v: "Thực đơn chỉ có chữ" },
              { k: "Sau", v: "Thẻ ảnh kèm giá" },
              { k: "Kết quả", v: "Hấp dẫn hơn và dễ lướt xem hơn" }
            ],
            img: "assets/img/website/qM129twj-Fn-B-Fast-Food-inner.webp"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Quy trình & Kết quả",
        title: "Quy trình thiết kế rõ ràng cho một website đồ ăn nhanh",
        text: "Từ dự án này, quy trình đi từ cảm nhận thương hiệu đến hành động của khách, và có thể dùng lại cho các website ăn uống tiếp theo.",
        blocks: [
          {
            type: "flow",
            items: ["Hiểu thương hiệu", "User flow & wireframe", "Thiết kế giao diện", "Kiểm tra trên mọi thiết bị", "Liên tục cải thiện"]
          },
          {
            type: "metrics",
            items: [
              { k: "Màu chủ đạo", v: "3", d: "Đỏ, vàng và kem, dùng trên mọi màn hình" },
              { k: "Hành động chính", v: "2", d: "Tìm món hoặc gọi món và gọi chi nhánh" }
            ]
          },
          { type: "image", src: "assets/img/website/wrhfWzgx-Fn-B-Fast-Food-main1.webp", alt: "Kết quả cuối cùng" }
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