// website beauty 4 - Angel Beauty Room
(function () {
const FIGMA_URL = "https://www.figma.com/proto/T3FBw11HepKnaljWMKUge8/spalamdep_huynhthicamhuyen?node-id=276-882&t=ZTGMv4NeIpZ9vNcX-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=276%3A882";
const FIGMA_IMG = "assets/img/website/Pz4fLHHS-Open-in-Figma.webp";

window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-beauty-4",
  file: "website-beauty-4",
  name: "Angel Beauty Room - Website Beauty Salon",
  imgs: [
    "assets/img/website/k6gHwDsV-BEAUTY-WELLNESS-Beauty-main.webp",
    "assets/img/website/N6KScKYr-BEAUTY-WELLNESS-Beauty-main1.webp"
  ],
  price: 0,
  color: "#e0197d",
  dots: ["#e0197d"],
  isNew: 1,
  kind: "case",
  brand: "Angel Beauty Room",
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
    eyebrow: "CASE 14 · WEB DESIGN · BEAUTY & WELLNESS",
    title: "Angel Beauty Room",
    lead: "Website tinh tế, hiện đại, thể hiện tác phẩm nail và làm đẹp một cách chăm chút, giúp việc liên hệ đặt lịch thật đơn giản.",
    desc: "Thiết kế website cho Angel Beauty Room: nhận diện đen, trắng và hồng, menu dịch vụ cùng bộ sưu tập mẫu, và lối đi rõ ràng để khám phá hoặc gọi điện, thiết kế ưu tiên mobile.",
    meta: [
      { k: "Vai trò", v: "UI/UX Designer" },
      { k: "Thời gian", v: "2025" }
    ],
    hero: "assets/img/website/Rp3mmxyV-BEAUTY-WELLNESS-Beauty-brand.webp",

    // Link Figma ở cấp detail
    figma: FIGMA_URL,
    figmaUrl: FIGMA_URL,
    figmaImg: FIGMA_IMG,

    duo: {
      src: "assets/duo/index.html",
      outer: "assets/img/website/KpgMFq8t-BEAUTY-WELLNESS-Beauty-outer.webp",
      inner: "assets/img/website/pvBFvnDs-BEAUTY-WELLNESS-Beauty-inner.webp",
      portrait: "assets/img/website/pvBFvnDs-BEAUTY-WELLNESS-Beauty-inner.webp",
      seated: "assets/img/website/pvBFvnDs-BEAUTY-WELLNESS-Beauty-inner.webp",
      standing: "assets/img/website/RpfG5s8j-BEAUTY-WELLNESS-Beauty-system.webp",
      durability: "assets/img/website/Rp3mmxyV-BEAUTY-WELLNESS-Beauty-brand.webp",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Angel Beauty Room thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: lời giới thiệu, bảng dịch vụ và bộ sưu tập mẫu trong một màn hình.",
        portrait: "Cầm dọc như một cuốn menu dịch vụ: bố cục thu gọn như trên tablet, bảng giá và mẫu nail cuộn dọc dễ đọc.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, tiêu đề lớn, nút khám phá và gọi điện ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem menu dịch vụ và mẫu nail ở góc nhìn thoải mái, như đang cầm menu ngay tại tiệm.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu đen, trắng, hồng và kiểu chữ nhìn rõ từ xa.",
        durability: "Đen, trắng và điểm nhấn hồng được dùng nhất quán trên mọi màn hình, từ logo Angel đến nút khám phá và gọi điện."
      },
      figma: FIGMA_URL,
      figmaUrl: FIGMA_URL,
      figmaImg: FIGMA_IMG
    },

    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Bối cảnh & Thách thức",
        title: "Một căn phòng làm đẹp ấm cúng và tinh tế, website phải cho thấy điều đó thật rõ",
        text: "Angel Beauty Room cung cấp dịch vụ nail và làm đẹp trong một không gian nhỏ nhưng có gu. Website cần giới thiệu nơi này, cho thấy các dịch vụ và giúp khách liên hệ thật nhanh.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Không gian nhỏ, ấm cúng vẫn phải trông chuyên nghiệp và đáng tin" },
              { n: "02", t: "Mẫu nail là những chi tiết nhỏ, nên ảnh phải lớn và rõ" },
              { n: "03", t: "Menu nhiều mức giá dễ khiến trang rối" },
              { n: "04", t: "Người xem cần được dẫn đến một hành động duy nhất: khám phá hoặc gọi đặt lịch" }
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
          { type: "callout", text: "Nút thắt lớn nhất: khách phải biết salon là ai, ở đâu và liên hệ bằng cách nào ngay ở màn hình đầu tiên." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Vào trang",        d: "Tìm kiếm · mạng xã hội · bản đồ", c: 2, r: 1 },
              { id: "b", t: "Màn hình đầu",     d: "Giới thiệu · địa chỉ · hotline",  c: 2, r: 2 },
              { id: "c", t: "Xem dịch vụ",      d: "Menu · bảng giá",                 c: 1, r: 3 },
              { id: "d", t: "Xem tác phẩm",     d: "Mẫu nail · ảnh không gian",       c: 3, r: 3 },
              { id: "e", t: "Gọi / đặt lịch",   d: "Nút khám phá · hotline",          c: 2, r: 4, hl: true }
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
        title: "Đen, trắng và một chút hồng, dùng đồng nhất trên mọi màn hình",
        text: "Nhận diện phát triển từ logo Angel viết tay: cảm giác mềm mại và gần gũi, nền đen trắng gọn gàng, cùng điểm nhấn hồng tươi cho nút bấm và hành động chính. Một hệ chữ đơn giản giúp tiêu đề và tên dịch vụ dễ đọc.",
        blocks: [
          { type: "image", src: "assets/img/website/RpfG5s8j-BEAUTY-WELLNESS-Beauty-system.webp", alt: "Hệ thống màu sắc và kiểu chữ" },
          {
            type: "chips",
            items: [
              { v: "Đen và trắng tạo không khí hiện đại, gọn gàng" },
              { v: "Điểm nhấn hồng cho nút bấm và lời kêu gọi hành động" },
              { v: "Logo viết tay tạo cá tính, chữ nội dung đơn giản cho dịch vụ" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Thiết kế giao diện",
        title: "Để màn hình đầu tiên thể hiện salon, dịch vụ và bước tiếp theo",
        text: "Bố cục được dựng theo ba bước: phần giới thiệu rõ ràng kèm địa chỉ và nút bấm, menu dịch vụ nền tối dễ lướt xem, và ảnh thật cho thấy tay nghề.",
        blocks: [
          {
            type: "module",
            tag: "Bước 1",
            title: "Giới thiệu kèm địa chỉ và hai nút rõ ràng",
            text: "Lời chào ngắn cùng địa chỉ salon, nút khám phá màu hồng và nút hotline viền mảnh cho khách biết phải đi đâu và làm gì tiếp theo.",
            chips: [
              { k: "Trước", v: "Thông tin liên hệ chỉ nằm ở chân trang" },
              { k: "Sau", v: "Địa chỉ và nút bấm ngay màn hình đầu" },
              { k: "Kết quả", v: "Dễ tìm và dễ liên hệ hơn" }
            ],
            img: "assets/img/website/KpgMFq8t-BEAUTY-WELLNESS-Beauty-outer.webp"
          },
          {
            type: "module",
            tag: "Bước 2",
            title: "Menu dịch vụ nền tối dễ lướt xem",
            text: "Dịch vụ và giá được xếp thành hai cột gọn gàng trên nền tối kèm ảnh nhỏ, để khách so sánh các lựa chọn mà không cần đọc dài.",
            chips: [
              { k: "Trước", v: "Một khối dài toàn chữ và giá" },
              { k: "Sau", v: "Menu hai cột kèm ảnh" },
              { k: "Kết quả", v: "Dễ lướt xem và dễ chọn hơn" }
            ],
            img: "assets/img/website/pvBFvnDs-BEAUTY-WELLNESS-Beauty-inner.webp"
          },
          {
            type: "module",
            tag: "Bước 3",
            title: "Ảnh làm việc thật tạo niềm tin",
            text: "Ảnh cận cảnh bộ nail đã hoàn thiện cho thấy tay nghề và sự tỉ mỉ, giúp khách mới yên tâm hơn trước khi đặt lịch.",
            chips: [
              { k: "Trước", v: "Ảnh stock chung chung" },
              { k: "Sau", v: "Ảnh thật của tiệm" },
              { k: "Kết quả", v: "Khách mới tin tưởng hơn" }
            ],
            img: "assets/img/website/Rp3mmxyV-BEAUTY-WELLNESS-Beauty-brand.webp"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Quy trình & Kết quả",
        title: "Quy trình thiết kế rõ ràng cho một website beauty salon",
        text: "Từ dự án này, quy trình đi từ cảm nhận thương hiệu đến hành động của khách, và có thể dùng lại cho các website làm đẹp, chăm sóc sức khoẻ tiếp theo.",
        blocks: [
          {
            type: "flow",
            items: ["Hiểu thương hiệu", "User flow & wireframe", "Thiết kế giao diện", "Kiểm tra trên mọi thiết bị", "Liên tục cải thiện"]
          },
          {
            type: "metrics",
            items: [
              { k: "Màu chủ đạo", v: "3", d: "Đen, trắng và hồng, dùng trên mọi màn hình" },
              { k: "Hành động chính", v: "2", d: "Khám phá dịch vụ hoặc gọi hotline" }
            ]
          },
          { type: "image", src: "assets/img/website/N6KScKYr-BEAUTY-WELLNESS-Beauty-main1.webp", alt: "Kết quả cuối cùng" }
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