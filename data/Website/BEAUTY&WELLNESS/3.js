// website beauty 3 - Cao Nail Studio
(function () {
const FIGMA_URL = "https://www.figma.com/proto/eZynbuuarJRnjWQSrYGkXx/nail_caohongthom_1672224_t11?node-id=24-436&t=Trs4L2VxAO1dCJBa-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=24%3A436";
const FIGMA_IMG = "assets/img/website/Pz4fLHHS-Open-in-Figma.webp";

window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-beauty-3",
  file: "website-beauty-3",
  name: "Cao Nail Studio - Website Tiệm Nail",
  imgs: [
    "assets/img/website/F4Kp36R9-BEAUTY-WELLNESS-Nail-main.webp",
    "assets/img/website/35fMqvQ0-BEAUTY-WELLNESS-Nail-main1.webp"
  ],
  price: 0,
  color: "#8c8c8c",
  dots: ["#8c8c8c"],
  isNew: 1,
  kind: "case",
  brand: "Cao Nail Studio",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Beauty & Wellness",
  year: "2025",

  // Link Figma ở cấp sản phẩm (phòng khi renderer đọc ở đây)
  figma: FIGMA_URL,
  figmaUrl: FIGMA_URL,
  figmaImg: FIGMA_IMG,

  detail: {
    popup: true,
    eyebrow: "CASE 13 · WEB DESIGN · BEAUTY & WELLNESS",
    title: "Cao Nail Studio",
    lead: "Website tối giản, sạch sẽ, cho thấy mỗi bộ nail như một tác phẩm nhỏ và giúp việc đặt lịch trở nên đơn giản.",
    desc: "Thiết kế website cho Cao Nail Studio: nhận diện đen, trắng và xám, bộ sưu tập mẫu nail và luồng đặt lịch đơn giản, thiết kế ưu tiên mobile.",
    meta: [
      { k: "Vai trò", v: "UI/UX Designer" },
      { k: "Thời gian", v: "2025" }
    ],
    hero: "assets/img/website/QjYmryJC-BEAUTY-WELLNESS-Nail-brand.webp",

    // Link Figma ở cấp detail
    figma: FIGMA_URL,
    figmaUrl: FIGMA_URL,
    figmaImg: FIGMA_IMG,

    duo: {
      src: "assets/duo/index.html",
      outer: "assets/img/website/F4HzFsQX-BEAUTY-WELLNESS-Nail-outer.webp",
      inner: "assets/img/website/4ZH0wrvC-BEAUTY-WELLNESS-Nail-inner.webp",
      portrait: "assets/img/website/4ZH0wrvC-BEAUTY-WELLNESS-Nail-inner.webp",
      seated: "assets/img/website/4ZH0wrvC-BEAUTY-WELLNESS-Nail-inner.webp",
      standing: "assets/img/website/67z1KjLr-BEAUTY-WELLNESS-Nail-system.webp",
      durability: "assets/img/website/QjYmryJC-BEAUTY-WELLNESS-Nail-brand.webp",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Cao Nail Studio thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: lời chào thương hiệu, bộ sưu tập mẫu nail và bảng dịch vụ trong một màn hình.",
        portrait: "Cầm dọc như một cuốn lookbook: bố cục thu gọn như trên tablet, các mẫu nail cuộn dọc dễ xem.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, tiêu đề lớn, nút đặt lịch ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem mẫu nail và bảng giá ở góc nhìn thoải mái, như đang lật lookbook ngay tại tiệm.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu xám và kiểu chữ nhìn rõ từ xa.",
        durability: "Đen, trắng và xám được dùng nhất quán trên mọi màn hình, từ logo CAO đến lời chào và bộ sưu tập mẫu nail."
      },
      figma: FIGMA_URL,
      figmaUrl: FIGMA_URL,
      figmaImg: FIGMA_IMG
    },

    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Bối cảnh & Thách thức",
        title: "Một tiệm nail tinh tế, website phải cho thấy rõ từng mẫu nail",
        text: "Cao Nail Studio cung cấp dịch vụ chăm sóc và vẽ nail nghệ thuật. Website cần cho thấy các mẫu nail thật, giải thích dịch vụ đơn giản và giúp đặt lịch nhanh.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Mẫu nail là những chi tiết nhỏ, nên ảnh phải lớn và rõ" },
              { n: "02", t: "Nhiều dịch vụ và mức giá dễ khiến trang rối" },
              { n: "03", t: "Tiệm mới cần trông chuyên nghiệp và đáng tin thật nhanh" },
              { n: "04", t: "Người xem cần được dẫn đến một hành động duy nhất: đặt lịch làm nail" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Phân tích",
        title: "Từ hành trình của khách, tìm ra điểm khách dễ rời đi",
        text: "Nhìn từ lúc khách vào trang đến lúc đặt lịch, có vài điểm khách thường dừng lại.",
        blocks: [
          { type: "callout", text: "Nút thắt lớn nhất: khách phải thấy được phong cách của tiệm, mẫu nail thật và cách đặt lịch ngay ở màn hình đầu tiên." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Vào trang",        d: "Tìm kiếm · mạng xã hội · bản đồ", c: 2, r: 1 },
              { id: "b", t: "Màn hình đầu",     d: "Lời chào · logo · đặt lịch",      c: 2, r: 2 },
              { id: "c", t: "Xem mẫu nail",     d: "Bộ sưu tập · hình ảnh",           c: 1, r: 3 },
              { id: "d", t: "Xem dịch vụ",      d: "Danh sách dịch vụ · giá",         c: 3, r: 3 },
              { id: "e", t: "Đặt lịch / nhắn",  d: "Nút đặt lịch · liên hệ",          c: 2, r: 4, hl: true }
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
        title: "Đen, trắng và xám nhẹ, dùng đồng nhất trên mọi màn hình",
        text: "Nhận diện phát triển từ logo CAO đậm nét: chữ đen mạnh mẽ, bảng màu xám trung tính cho cảm giác gọn gàng và nhiều khoảng trắng để ảnh nail luôn là nhân vật chính. Một hệ chữ đơn giản giúp tiêu đề và tên dịch vụ dễ đọc.",
        blocks: [
          { type: "image", src: "assets/img/website/67z1KjLr-BEAUTY-WELLNESS-Nail-system.webp", alt: "Hệ thống màu sắc và kiểu chữ" },
          {
            type: "chips",
            items: [
              { v: "Đen và trắng tạo không khí hiện đại, gọn gàng" },
              { v: "Xám nhẹ để ảnh luôn là tâm điểm" },
              { v: "Logo đậm, tiêu đề mảnh và thanh lịch" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Thiết kế giao diện",
        title: "Để màn hình đầu tiên thể hiện phong cách tiệm, mẫu nail và bước tiếp theo",
        text: "Bố cục được dựng theo ba bước: khối chào nhẹ nhàng mang giọng điệu thương hiệu, bộ sưu tập mẫu nail, và danh sách dịch vụ rõ ràng kèm nút đặt lịch.",
        blocks: [
          {
            type: "module",
            tag: "Bước 1",
            title: "Khối chào mang giọng điệu thương hiệu",
            text: "Lời chào chữ serif lớn đặt cạnh tên tiệm viết dọc cho khách cảm nhận không khí nơi này ngay trước khi cuộn trang.",
            chips: [
              { k: "Trước", v: "Đoạn giới thiệu chung chung" },
              { k: "Sau", v: "Khối chào ngay màn hình đầu" },
              { k: "Kết quả", v: "Phong cách hiện rõ ngay lập tức" }
            ],
            img: "assets/img/website/F4HzFsQX-BEAUTY-WELLNESS-Nail-outer.webp"
          },
          {
            type: "module",
            tag: "Bước 2",
            title: "Bộ sưu tập mẫu nail",
            text: "Ảnh thật các bộ nail đã hoàn thiện nằm trong lưới gọn gàng cùng tên ngắn, để khách chọn mẫu mà không cần đọc dài.",
            chips: [
              { k: "Trước", v: "Danh sách dịch vụ chỉ có chữ" },
              { k: "Sau", v: "Lưới ảnh kèm tên ngắn gọn" },
              { k: "Kết quả", v: "Dễ chọn mẫu hơn" }
            ],
            img: "assets/img/website/4ZH0wrvC-BEAUTY-WELLNESS-Nail-inner.webp"
          },
          {
            type: "module",
            tag: "Bước 3",
            title: "Ảnh làm việc thật tạo niềm tin",
            text: "Ảnh cận cảnh kỹ thuật viên đang làm nail cho khách cho thấy tay nghề và sự tận tâm, giúp khách mới yên tâm hơn trước khi đặt lịch.",
            chips: [
              { k: "Trước", v: "Ảnh stock chung chung" },
              { k: "Sau", v: "Ảnh thật khi làm việc" },
              { k: "Kết quả", v: "Khách mới tin tưởng hơn" }
            ],
            img: "assets/img/website/QjYmryJC-BEAUTY-WELLNESS-Nail-brand.webp"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Quy trình & Kết quả",
        title: "Quy trình thiết kế rõ ràng cho một website tiệm nail",
        text: "Từ dự án này, quy trình đi từ cảm nhận thương hiệu đến hành động của khách, và có thể dùng lại cho các website làm đẹp, chăm sóc sức khoẻ tiếp theo.",
        blocks: [
          {
            type: "flow",
            items: ["Hiểu thương hiệu", "User flow & wireframe", "Thiết kế giao diện", "Kiểm tra trên mọi thiết bị", "Liên tục cải thiện"]
          },
          {
            type: "metrics",
            items: [
              { k: "Màu chủ đạo", v: "3", d: "Đen, trắng và xám, dùng trên mọi màn hình" },
              { k: "Hành động chính", v: "2", d: "Xem mẫu nail hoặc đặt lịch làm nail" }
            ]
          },
          { type: "image", src: "assets/img/website/35fMqvQ0-BEAUTY-WELLNESS-Nail-main1.webp", alt: "Kết quả cuối cùng" }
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