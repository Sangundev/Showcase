// website beauty 2 - EDRIC Men's Hair Studio
(function () {
const FIGMA_URL = "https://www.figma.com/proto/btfvWBFMnRjyeP6EjYOtIu/salontocnma_trakyvietnam_0865225_t6?node-id=3594-261&t=EWNFRtcyDmIQbRHn-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3594%3A261";
const FIGMA_IMG = "assets/img/website/Pz4fLHHS-Open-in-Figma.webp";

window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-beauty-2",
  file: "website-beauty-2",
  name: "EDRIC - Website Salon Tóc Nam",
  imgs: [
    "assets/img/website/wFGk6cY7-BEAUTY-WELLNESS-Hair-salon-main.webp",
    "assets/img/website/qMyTJbrD-BEAUTY-WELLNESS-Hair-salon-main1.webp"
  ],
  price: 0,
  color: "#b59a62",
  dots: ["#b59a62"],
  isNew: 1,
  kind: "case",
  brand: "EDRIC",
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
    eyebrow: "CASE 12 · WEB DESIGN · BEAUTY & WELLNESS",
    title: "EDRIC",
    lead: "Website gọn gàng, sắc nét, giúp khách thấy ngay phong cách của salon tóc nam và đặt lịch cắt tóc chỉ trong vài chạm.",
    desc: "Thiết kế website cho EDRIC Men's Hair Studio: nhận diện đen, xám và vàng, bộ sưu tập kiểu tóc và luồng đặt lịch đơn giản, thiết kế ưu tiên mobile.",
    meta: [
      { k: "Vai trò", v: "UI/UX Designer" },
      { k: "Thời gian", v: "2025" }
    ],
    hero: "assets/img/website/Z1YGhzBS-BEAUTY-WELLNESS-Hair-salon-brand.webp",

    // Link Figma ở cấp detail
    figma: FIGMA_URL,
    figmaUrl: FIGMA_URL,
    figmaImg: FIGMA_IMG,

    duo: {
      src: "assets/duo/index.html",
      outer: "assets/img/website/fGM2PxW9-BEAUTY-WELLNESS-Hair-salon-outer.webp",
      inner: "assets/img/website/5g2JkRtV-BEAUTY-WELLNESS-Hair-salon-inner.webp",
      portrait: "assets/img/website/5g2JkRtV-BEAUTY-WELLNESS-Hair-salon-inner.webp",
      seated: "assets/img/website/5g2JkRtV-BEAUTY-WELLNESS-Hair-salon-inner.webp",
      standing: "assets/img/website/hFvFBpw7-BEAUTY-WELLNESS-Hair-salon-system.webp",
      durability: "assets/img/website/Z1YGhzBS-BEAUTY-WELLNESS-Hair-salon-brand.webp",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website EDRIC thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: không gian salon, bộ sưu tập kiểu tóc và nút đặt lịch trong một màn hình.",
        portrait: "Cầm dọc như một cuốn lookbook: bố cục thu gọn như trên tablet, các kiểu tóc nam cuộn dọc dễ xem.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, hình ảnh salon lớn, nút đặt lịch ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem các kiểu tóc ở góc nhìn thoải mái, như đang lật lookbook ngay tại salon.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu xám, vàng và kiểu chữ nhìn rõ từ xa.",
        durability: "Đen, xám và điểm nhấn vàng được dùng nhất quán trên mọi màn hình, từ logo EDRIC đến banner và bộ sưu tập kiểu tóc."
      },
      figma: FIGMA_URL,
      figmaUrl: FIGMA_URL,
      figmaImg: FIGMA_IMG
    },

    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Bối cảnh & Thách thức",
        title: "Một salon tóc nam mang phong cách mạnh, website phải cho thấy điều đó ngay từ cái nhìn đầu tiên",
        text: "EDRIC là salon tóc nam. Website cần cho thấy không gian và các kiểu tóc, tạo niềm tin với khách mới và giúp đặt lịch thật nhanh.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Cảm giác hiện đại, sành điệu phải toát ra mà không cần mô tả dài" },
              { n: "02", t: "Khách muốn thấy kết quả cắt tóc thật trước khi chọn" },
              { n: "03", t: "Salon mới cần trông chuyên nghiệp và đáng tin thật nhanh" },
              { n: "04", t: "Người xem cần được dẫn đến một hành động duy nhất: đặt lịch cắt tóc" }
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
          { type: "callout", text: "Nút thắt lớn nhất: khách phải thấy được phong cách salon, kiểu tóc thật và cách đặt lịch ngay ở màn hình đầu tiên." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Vào trang",        d: "Tìm kiếm · mạng xã hội · bản đồ",   c: 2, r: 1 },
              { id: "b", t: "Màn hình đầu",     d: "Ảnh salon · logo · đặt lịch",       c: 2, r: 2 },
              { id: "c", t: "Xem kiểu tóc",     d: "Bộ sưu tập · hình ảnh",             c: 1, r: 3 },
              { id: "d", t: "Kiểm tra salon",   d: "Không gian · địa chỉ · giờ mở cửa", c: 3, r: 3 },
              { id: "e", t: "Đặt lịch / nhắn",  d: "Nút đặt lịch · Zalo",               c: 2, r: 4, hl: true }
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
        title: "Đen, xám và một chút vàng, dùng đồng nhất trên mọi màn hình",
        text: "Nhận diện phát triển từ logo EDRIC: chữ đen mảnh và tự tin, bảng màu xám trung tính cho cảm giác gọn gàng, điểm nhấn vàng tạo vẻ cao cấp. Một hệ chữ đơn giản giúp tiêu đề và tên dịch vụ dễ đọc.",
        blocks: [
          { type: "image", src: "assets/img/website/hFvFBpw7-BEAUTY-WELLNESS-Hair-salon-system.webp", alt: "Hệ thống màu sắc và kiểu chữ" },
          {
            type: "chips",
            items: [
              { v: "Đen và xám tạo không khí hiện đại, gọn gàng" },
              { v: "Điểm nhấn vàng tạo cảm giác cao cấp" },
              { v: "Chữ logo mảnh, giãn rộng đi cùng chữ nội dung đơn giản" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Thiết kế giao diện",
        title: "Để màn hình đầu tiên thể hiện salon, kiểu tóc và bước tiếp theo",
        text: "Bố cục được dựng theo ba bước: banner với không gian salon, bộ sưu tập kiểu tóc, và khu vực đặt lịch rõ ràng kèm các nút liên hệ nhanh.",
        blocks: [
          {
            type: "module",
            tag: "Bước 1",
            title: "Banner với không gian salon",
            text: "Ảnh lớn về nội thất salon kèm logo và nút đặt lịch giúp khách hiểu nơi này như thế nào trước khi đọc bất kỳ chữ nào.",
            chips: [
              { k: "Trước", v: "Ảnh salon nằm chìm trong trang" },
              { k: "Sau", v: "Ảnh salon ngay màn hình đầu" },
              { k: "Kết quả", v: "Phong cách hiện rõ ngay lập tức" }
            ],
            img: "assets/img/website/qMyTJbrD-BEAUTY-WELLNESS-Hair-salon-main1.webp"
          },
          {
            type: "module",
            tag: "Bước 2",
            title: "Bộ sưu tập kiểu tóc",
            text: "Ảnh thật các kiểu tóc đã hoàn thiện nằm trong lưới gọn gàng cùng tên ngắn, để khách chọn kiểu mà không cần đọc dài.",
            chips: [
              { k: "Trước", v: "Danh sách dịch vụ chỉ có chữ" },
              { k: "Sau", v: "Lưới ảnh kèm tên ngắn gọn" },
              { k: "Kết quả", v: "Dễ chọn kiểu tóc hơn" }
            ],
            img: "assets/img/website/5g2JkRtV-BEAUTY-WELLNESS-Hair-salon-inner.webp"
          },
          {
            type: "module",
            tag: "Bước 3",
            title: "Nút liên hệ nhanh tạo niềm tin",
            text: "Các nút Facebook, Instagram và Zalo luôn hiện trên màn hình, đi cùng ảnh thật mặt tiền salon, giúp khách liên hệ nhanh và tin rằng địa điểm này có thật.",
            chips: [
              { k: "Trước", v: "Thông tin liên hệ chỉ nằm ở chân trang" },
              { k: "Sau", v: "Nút nổi hiện trên mọi màn hình" },
              { k: "Kết quả", v: "Dễ liên hệ và đặt lịch hơn" }
            ],
            img: "assets/img/website/fGM2PxW9-BEAUTY-WELLNESS-Hair-salon-outer.webp"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Quy trình & Kết quả",
        title: "Quy trình thiết kế rõ ràng cho một website salon",
        text: "Từ dự án này, quy trình đi từ cảm nhận thương hiệu đến hành động của khách, và có thể dùng lại cho các website làm đẹp, chăm sóc sức khoẻ tiếp theo.",
        blocks: [
          {
            type: "flow",
            items: ["Hiểu thương hiệu", "User flow & wireframe", "Thiết kế giao diện", "Kiểm tra trên mọi thiết bị", "Liên tục cải thiện"]
          },
          {
            type: "metrics",
            items: [
              { k: "Màu chủ đạo", v: "3", d: "Đen, xám và vàng, dùng trên mọi màn hình" },
              { k: "Hành động chính", v: "2", d: "Xem kiểu tóc hoặc đặt lịch cắt tóc" }
            ]
          },
          { type: "image", src: "assets/img/website/qMyTJbrD-BEAUTY-WELLNESS-Hair-salon-main1.webp", alt: "Kết quả cuối cùng" }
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