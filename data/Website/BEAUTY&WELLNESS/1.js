// website beauty 1 - Hương Nhã Spa
(function () {
const FIGMA_URL = "https://www.figma.com/proto/dP9DlyiBZ7YSQLTfKiAWGf/spalamdep_phamthidung?node-id=1677-1638&starting-point-node-id=1677%3A1638&t=o6P4xkIF3JCxA2Z7-1";
const FIGMA_IMG = "assets/img/website/Pz4fLHHS-Open-in-Figma.webp";

window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-beauty-1",
  file: "website-beauty-1",
  name: "Hương Nhã Spa - Website Spa & Làm đẹp",
  imgs: [
    "assets/img/website/BHChNxmZ-BEAUTY-WELLNESS-spa-main.webp",
    "assets/img/website/j9D7zn0d-BEAUTY-WELLNESS-spa-main1.webp"
  ],
  price: 0,
  color: "#b98a62",
  dots: ["#b98a62"],
  isNew: 1,
  kind: "case",
  brand: "Hương Nhã Spa",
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
    eyebrow: "CASE 11 · WEB DESIGN · BEAUTY & WELLNESS",
    title: "Hương Nhã Spa",
    lead: "Website nhẹ nhàng, sang trọng, giúp khách cảm nhận được sự thư giãn của spa ngay trước khi đặt lịch.",
    desc: "Thiết kế website cho Hương Nhã Spa: nhận diện nâu be và vàng đồng ấm áp, khu vực giới thiệu dịch vụ và luồng đặt lịch đơn giản, thiết kế ưu tiên mobile.",
    meta: [
      { k: "Vai trò", v: "UI/UX Designer" },
      { k: "Thời gian", v: "2025" }
    ],
    hero: "assets/img/website/jvcxYNwV-BEAUTY-WELLNESS-spa-brand.webp",

    // Link Figma ở cấp detail
    figma: FIGMA_URL,
    figmaUrl: FIGMA_URL,
    figmaImg: FIGMA_IMG,

    duo: {
      src: "assets/duo/index.html",
      outer: "assets/img/website/5W02rqsx-BEAUTY-WELLNESS-spa-outer.webp",
      inner: "assets/img/website/Kz3xsHck-BEAUTY-WELLNESS-spa-inner.webp",
      portrait: "assets/img/website/Kz3xsHck-BEAUTY-WELLNESS-spa-inner.webp",
      seated: "assets/img/website/Kz3xsHck-BEAUTY-WELLNESS-spa-inner.webp",
      standing: "assets/img/website/PGpZf9D5-BEAUTY-WELLNESS-spa-system.webp",
      durability: "assets/img/website/jvcxYNwV-BEAUTY-WELLNESS-spa-brand.webp",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Hương Nhã Spa thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner ưu đãi, dịch vụ nổi bật và hình ảnh không gian spa trong một màn hình.",
        portrait: "Cầm dọc như một cuốn sổ liệu trình: bố cục thu gọn như trên tablet, dịch vụ và hình ảnh cuộn dọc dễ đọc.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, tiêu đề lớn, nút đặt lịch ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem dịch vụ và hình ảnh liệu trình ở góc nhìn thoải mái, giúp khách mới yên tâm trước khi đặt lịch.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu nâu be và kiểu chữ nhìn rõ từ xa.",
        durability: "Nâu be, vàng đồng và kem được dùng nhất quán trên mọi màn hình, từ logo HN đến banner và khối dịch vụ nổi bật."
      },
      figma: FIGMA_URL,
      figmaUrl: FIGMA_URL,
      figmaImg: FIGMA_IMG
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Bối cảnh & Thách thức",
        title: "Một spa xây trên sự thư giãn, website cũng phải êm dịu như chính liệu trình",
        text: "Hương Nhã Spa cung cấp các liệu trình làm đẹp và chăm sóc sức khoẻ. Website cần cho thấy không gian, các dịch vụ nổi bật và giúp khách mới đủ yên tâm để đặt lịch.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Cảm giác thư giãn, chăm sóc của một liệu trình rất khó truyền tải qua màn hình" },
              { n: "02", t: "Nhiều dịch vụ dễ khiến trang rối và khó chọn" },
              { n: "03", t: "Khách mới cần sự tin tưởng: ảnh thật, nhân viên thật, kết quả thật" },
              { n: "04", t: "Người xem cần được dẫn đến một hành động duy nhất: đặt lịch" }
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
          { type: "callout", text: "Nút thắt lớn nhất: khách phải thấy được không khí spa, dịch vụ nổi bật và cách đặt lịch ngay ở màn hình đầu tiên." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Vào trang",       d: "Tìm kiếm · mạng xã hội · giới thiệu", c: 2, r: 1 },
              { id: "b", t: "Màn hình đầu",    d: "Banner · ưu đãi · logo",              c: 2, r: 2 },
              { id: "c", t: "Xem dịch vụ",     d: "Liệu trình · hình ảnh",               c: 1, r: 3 },
              { id: "d", t: "Kiểm tra uy tín", d: "Nhân viên · không gian · phản hồi",   c: 3, r: 3 },
              { id: "e", t: "Đặt lịch / gọi",  d: "Nút đặt lịch · hotline",              c: 2, r: 4, hl: true }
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
        title: "Nâu be ấm và vàng đồng, dùng đồng nhất trên mọi màn hình",
        text: "Nhận diện phát triển từ logo HN màu vàng: nâu be và kem mang lại sự êm dịu, vàng đồng tạo cảm giác sang trọng. Một hệ chữ tinh gọn giúp tên dịch vụ và phần mô tả dễ đọc.",
        blocks: [
          { type: "image", src: "assets/img/website/PGpZf9D5-BEAUTY-WELLNESS-spa-system.webp", alt: "Hệ thống màu sắc và kiểu chữ" },
          {
            type: "chips",
            items: [
              { v: "Nâu be và kem tạo không khí êm dịu" },
              { v: "Vàng đồng tạo cảm giác sang trọng, chất lượng" },
              { v: "Kiểu chữ tinh gọn cho tên dịch vụ" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Thiết kế giao diện",
        title: "Để màn hình đầu tiên thể hiện không khí, dịch vụ và bước tiếp theo",
        text: "Bố cục được dựng theo ba bước: banner ấm áp kèm ưu đãi, khối dịch vụ nổi bật với ảnh thật, và thư viện ảnh cho thấy không gian cùng đội ngũ.",
        blocks: [
          {
            type: "module",
            tag: "Bước 1",
            title: "Banner với ưu đãi và không khí spa",
            text: "Banner ấm áp với ảnh liệu trình, hoạ tiết vàng và ưu đãi rõ ràng giúp khách hiểu spa như thế nào trước khi đọc bất kỳ chữ nào.",
            chips: [
              { k: "Trước", v: "Ưu đãi nằm bên dưới danh sách dịch vụ" },
              { k: "Sau", v: "Banner ưu đãi ngay màn hình đầu" },
              { k: "Kết quả", v: "Không khí và ưu đãi hiện rõ ngay" }
            ],
            img: "assets/img/website/j9D7zn0d-BEAUTY-WELLNESS-spa-main1.webp"
          },
          {
            type: "module",
            tag: "Bước 2",
            title: "Dịch vụ nổi bật trong khung vòm",
            text: "Mỗi dịch vụ nằm trong một khung vòm mềm mại, kèm ảnh thật và tên ngắn gọn, để khách nhìn là hiểu liệu trình mà không cần đọc dài.",
            chips: [
              { k: "Trước", v: "Danh sách dịch vụ chỉ có chữ" },
              { k: "Sau", v: "Khung vòm có ảnh và tên dịch vụ" },
              { k: "Kết quả", v: "Dễ lướt xem và dễ chọn hơn" }
            ],
            img: "assets/img/website/5W02rqsx-BEAUTY-WELLNESS-spa-outer.webp"
          },
          {
            type: "module",
            tag: "Bước 3",
            title: "Thư viện ảnh tạo niềm tin",
            text: "Ảnh thật về không gian, đội ngũ và liệu trình khiến spa trở nên chân thực, giúp khách mới yên tâm hơn trước khi đặt lịch.",
            chips: [
              { k: "Trước", v: "Ảnh stock chung chung" },
              { k: "Sau", v: "Ảnh thật của spa" },
              { k: "Kết quả", v: "Khách mới tin tưởng hơn" }
            ],
            img: "assets/img/website/Kz3xsHck-BEAUTY-WELLNESS-spa-inner.webp"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Quy trình & Kết quả",
        title: "Quy trình thiết kế rõ ràng cho một website spa",
        text: "Từ dự án này, quy trình đi từ cảm nhận thương hiệu đến hành động của khách, và có thể dùng lại cho các website làm đẹp, chăm sóc sức khoẻ tiếp theo.",
        blocks: [
          {
            type: "flow",
            items: ["Hiểu thương hiệu", "User flow & wireframe", "Thiết kế giao diện", "Kiểm tra trên mọi thiết bị", "Liên tục cải thiện"]
          },
          {
            type: "metrics",
            items: [
              { k: "Màu chủ đạo", v: "3", d: "Nâu be, vàng đồng và kem, dùng trên mọi màn hình" },
              { k: "Hành động chính", v: "2", d: "Xem dịch vụ hoặc đặt lịch liệu trình" }
            ]
          },
          { type: "image", src: "assets/img/website/j9D7zn0d-BEAUTY-WELLNESS-spa-main1.webp", alt: "Kết quả cuối cùng" }
        ]
      }
    ]
  }
});
})();