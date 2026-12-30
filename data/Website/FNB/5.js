// website fnb 5 - Gia Khang Coffee & Tea
(function () {
const FIGMA_URL = "https://www.figma.com/proto/I8MogJJSzykmDrCZMtxyqz/nuocuongbanhkeo_ledotrongkhoa?node-id=3655-1298&t=MNVgnfWIT9cWU0FW-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3655%3A1298";
const FIGMA_IMG = "assets/img/website/Pz4fLHHS-Open-in-Figma.webp";

window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-fnb-5",
  file: "website-fnb-5",
  name: "Gia Khang - Website Cà Phê & Trà",
  imgs: [
    "assets/img/website/ZpS7wHkK-Fn-B-coffee-main.webp",
    "assets/img/website/5xvQVKzz-Fn-B-coffee-main1.webp"
  ],
  price: 0,
  color: "#8a3b1f",
  dots: ["#8a3b1f", "#b8433d"],
  isNew: 1,
  kind: "case",
  brand: "Gia Khang",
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
    eyebrow: "CASE 21 · WEB DESIGN · FOOD & BEVERAGE",
    title: "Gia Khang",
    lead: "Website ấm áp, thân thiện, khiến một quán cà phê và trà trong khu phố trở nên ấm cúng và dễ gọi món.",
    desc: "Thiết kế website cho Gia Khang Coffee & Tea: nhận diện nâu và đỏ lấy từ bảng hiệu quán, bộ sưu tập không gian ấm cúng, thực đơn có ảnh món nước và luồng chọn món rồi ghé quán đơn giản, thiết kế ưu tiên mobile.",
    meta: [
      { k: "Vai trò", v: "UI/UX Designer" },
      { k: "Thời gian", v: "2025" }
    ],
    hero: "assets/img/website/FbqDqY0B-Fn-B-coffee-brand.webp",

    // Link Figma ở cấp detail
    figma: FIGMA_URL,
    figmaUrl: FIGMA_URL,
    figmaImg: FIGMA_IMG,

    duo: {
      src: "assets/duo/index.html",
      outer: "assets/img/website/qFMvKp40-Fn-B-coffee-outer.webp",
      inner: "assets/img/website/jZHPqJBQ-Fn-B-coffee-inner.webp",
      portrait: "assets/img/website/jZHPqJBQ-Fn-B-coffee-inner.webp",
      seated: "assets/img/website/jZHPqJBQ-Fn-B-coffee-inner.webp",
      standing: "assets/img/website/wFPCqtKX-Fn-B-coffee-system.webp",
      durability: "assets/img/website/FbqDqY0B-Fn-B-coffee-brand.webp",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Gia Khang Coffee & Tea thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner chào mừng, thực đơn có hình món và không gian quán trong một màn hình.",
        portrait: "Cầm dọc như một cuốn menu quán cà phê: bố cục thu gọn như trên tablet, các món nước cuộn dọc dễ đọc.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, ưu đãi nổi bật và các món nước dễ chọn bằng một tay.",
        seated: "Đặt máy xuống bàn để xem không gian quán và hình ảnh món nước ở góc nhìn thoải mái, như đang ngồi chọn món tại quán.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu nâu và đỏ, kiểu chữ và logo tròn nhìn rõ từ xa.",
        durability: "Nâu và đỏ từ bảng hiệu Gia Khang được dùng nhất quán trên mọi màn hình, từ banner đến thẻ món nước và nút chọn món."
      },
      figma: FIGMA_URL,
      figmaUrl: FIGMA_URL,
      figmaImg: FIGMA_IMG
    },

    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Bối cảnh & Thách thức",
        title: "Một quán cà phê và trà thân thiện trong khu phố, website cũng phải ấm áp như vậy",
        text: "Gia Khang Coffee & Tea phục vụ cà phê và trà trong một góc quán ấm cúng. Website cần cho thấy cá tính của quán, trình bày thực đơn rõ ràng và khiến người xem muốn ghé thăm.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Cảm giác ấm cúng của quán rất khó truyền tải qua màn hình" },
              { n: "02", t: "Thực đơn giấy dạng dày đặc chữ khó lướt xem trên điện thoại" },
              { n: "03", t: "Khách tìm ưu đãi và giá trước khi quyết định ghé quán" },
              { n: "04", t: "Người xem cần được dẫn đến một hành động duy nhất: chọn món và ghé quán" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Phân tích",
        title: "Từ hành trình của khách, tìm ra điểm khách dễ rời đi",
        text: "Nhìn từ lúc khách vào trang đến lúc ghé quán, có vài điểm khách thường dừng lại.",
        blocks: [
          { type: "callout", text: "Nút thắt lớn nhất: khách phải thấy được không khí quán, một ưu đãi và các món nước ngay ở những màn hình đầu tiên." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Vào trang",        d: "Tìm kiếm · mạng xã hội · bản đồ",       c: 2, r: 1 },
              { id: "b", t: "Màn hình đầu",     d: "Logo · ưu đãi · ảnh món nước",          c: 2, r: 2 },
              { id: "c", t: "Xem thực đơn",     d: "Cà phê · trà · hình ảnh · giá",         c: 1, r: 3 },
              { id: "d", t: "Xem không gian",   d: "Thư viện ảnh · địa chỉ · giờ mở cửa",   c: 3, r: 3 },
              { id: "e", t: "Gọi món / ghé quán", d: "Nút gọi món · chỉ đường",             c: 2, r: 4, hl: true }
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
        title: "Nâu cà phê cùng đỏ ấm, dùng đồng nhất trên mọi màn hình",
        text: "Nhận diện phát triển từ bảng hiệu tròn của Gia Khang: nâu đậm cho cà phê và sự dễ chịu, đỏ ấm cho năng lượng và ưu đãi, cùng nền kem nhẹ để ảnh món nước luôn là tâm điểm. Một hệ chữ rõ ràng giúp tên món và giá dễ đọc.",
        blocks: [
          { type: "image", src: "assets/img/website/wFPCqtKX-Fn-B-coffee-system.webp", alt: "Hệ thống màu sắc và kiểu chữ" },
          {
            type: "chips",
            items: [
              { v: "Nâu gợi cà phê và sự dễ chịu" },
              { v: "Đỏ tạo năng lượng và làm nổi bật ưu đãi" },
              { v: "Nền kem để ảnh món nước nổi bật" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Thiết kế giao diện",
        title: "Để những màn hình đầu tiên thể hiện quán, ưu đãi và các món nước",
        text: "Bố cục được dựng theo ba bước: banner với lời chào của quán kèm ưu đãi rõ ràng, thực đơn có ảnh món nước, và thư viện ảnh không gian ấm cúng.",
        blocks: [
          {
            type: "module",
            tag: "Bước 1",
            title: "Banner với lời chào và ưu đãi",
            text: "Lời chào ấm áp, giá ưu đãi nổi bật và ảnh một ly nước mát cho người xem biết quán có gì trước khi đọc bất kỳ chữ nào.",
            chips: [
              { k: "Trước", v: "Ưu đãi nằm lẫn trong thực đơn" },
              { k: "Sau", v: "Ưu đãi ngay màn hình đầu" },
              { k: "Kết quả", v: "Sự quan tâm có ngay lập tức" }
            ],
            img: "assets/img/website/FbqDqY0B-Fn-B-coffee-brand.webp"
          },
          {
            type: "module",
            tag: "Bước 2",
            title: "Thực đơn có ảnh món nước",
            text: "Các món nước nằm trong thẻ gọn gàng kèm ảnh, tên ngắn và giá, để khách so sánh và chọn thật nhanh.",
            chips: [
              { k: "Trước", v: "Menu giấy chỉ có chữ" },
              { k: "Sau", v: "Thẻ ảnh kèm giá" },
              { k: "Kết quả", v: "Hấp dẫn hơn và dễ lướt xem hơn" }
            ],
            img: "assets/img/website/jZHPqJBQ-Fn-B-coffee-inner.webp"
          },
          {
            type: "module",
            tag: "Bước 3",
            title: "Thư viện ảnh không gian ấm cúng",
            text: "Ảnh những chỗ ngồi, cây xanh và góc nhỏ của quán cho thấy không khí nơi này, để khách hình dung được mình ngồi ở đó.",
            chips: [
              { k: "Trước", v: "Chỉ một ảnh duy nhất của quán" },
              { k: "Sau", v: "Thư viện ảnh dạng băng chuyền" },
              { k: "Kết quả", v: "Lý do ghé quán mạnh hơn" }
            ],
            img: "assets/img/website/qFMvKp40-Fn-B-coffee-outer.webp"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Quy trình & Kết quả",
        title: "Quy trình thiết kế rõ ràng cho một website quán cà phê và trà",
        text: "Từ dự án này, quy trình đi từ cảm nhận thương hiệu đến hành động của khách, và có thể dùng lại cho các website quán cà phê, đồ uống tiếp theo.",
        blocks: [
          {
            type: "flow",
            items: ["Hiểu thương hiệu", "User flow & wireframe", "Thiết kế giao diện", "Kiểm tra trên mọi thiết bị", "Liên tục cải thiện"]
          },
          {
            type: "metrics",
            items: [
              { k: "Màu chủ đạo", v: "3", d: "Nâu, đỏ và kem, dùng trên mọi màn hình" },
              { k: "Hành động chính", v: "2", d: "Chọn món nước hoặc ghé quán" }
            ]
          },
          { type: "image", src: "assets/img/website/5xvQVKzz-Fn-B-coffee-main1.webp", alt: "Kết quả cuối cùng" }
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