// website education 1 - Happy Flower
(function () {
const FIGMA_URL = "https://www.figma.com/proto/gOWKhpXRqR25yNgdWOPcXz/mamnon_nguyenthithulan_0770725_t6?node-id=5552-2175&t=0vEeSSeegTsvdVGj-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=5552%3A2175";
const FIGMA_IMG = "assets/img/website/Pz4fLHHS-Open-in-Figma.webp";

window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-education-1",
  file: "website-education-1",
  name: "Happy Flower - Website Trường Mầm Non",
  imgs: [
    "assets/img/website/7dDMrhTN-EDUCATION-Preschool-main.webp",
    "assets/img/website/0jNk20Z7-EDUCATION-Preschool-main1.webp"
  ],
  price: 0,
  color: "#f58634",
  dots: ["#f58634"],
  isNew: 1,
  kind: "case",
  brand: "Happy Flower",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Education",
  year: "2025",

  // Link Figma ở cấp sản phẩm (phòng khi renderer đọc ở đây)
  figma: FIGMA_URL,
  figmaUrl: FIGMA_URL,
  figmaImg: FIGMA_IMG,

  detail: {
    popup: true,
    eyebrow: "CASE 05 · WEB DESIGN · EDUCATION",
    title: "Happy Flower",
    lead: "Website mầm non vui tươi, giúp phụ huynh cảm nhận được sự ấm áp của trường ngay trước khi đến thăm.",
    desc: "Thiết kế website cho Trường Mầm non Happy Flower: nhận diện vui nhộn, tin tức và sự kiện của trường, cùng lối đi rõ ràng để đăng ký Open Day, thiết kế ưu tiên mobile.",
    meta: [
      { k: "Vai trò", v: "UI/UX Designer" },
      { k: "Thời gian", v: "2025" }
    ],
    hero: "assets/img/website/gF6m6YBg-EDUCATION-Preschool-brand.webp",

    // Link Figma ở cấp detail
    figma: FIGMA_URL,
    figmaUrl: FIGMA_URL,
    figmaImg: FIGMA_IMG,

    duo: {
      src: "assets/duo/index.html",
      outer: "assets/img/website/4nvY4ryF-EDUCATION-Preschool-outer.webp",
      inner: "assets/img/website/rR6Nqtws-EDUCATION-Skills-training-inner.webp",
      portrait: "assets/img/website/rR6Nqtws-EDUCATION-Skills-training-inner.webp",
      seated: "assets/img/website/rR6Nqtws-EDUCATION-Skills-training-inner.webp",
      standing: "assets/img/website/8gXsCjjY-EDUCATION-Preschool-system.webp",
      durability: "assets/img/website/gF6m6YBg-EDUCATION-Preschool-brand.webp",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Happy Flower thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner Open Day, tin tức và sự kiện của trường trong một màn hình.",
        portrait: "Cầm dọc như một cuốn sổ liên lạc: bố cục thu gọn như trên tablet, tin tức và hoạt động của bé cuộn dọc dễ đọc.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, tiêu đề lớn, nút đăng ký ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để phụ huynh đọc tin tức và xem hình ảnh hoạt động của bé ở góc nhìn thoải mái.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu cam, hồng, xanh lá và kiểu chữ nhìn rõ từ xa.",
        durability: "Cam, hồng và xanh lá lấy từ logo bông hoa được dùng nhất quán trên mọi màn hình, từ banner Open Day đến khối tin tức."
      },
      figma: FIGMA_URL,
      figmaUrl: FIGMA_URL,
      figmaImg: FIGMA_IMG
    },

    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Bối cảnh & Thách thức",
        title: "Một ngôi trường mầm non đầy niềm vui, website phải giành được lòng tin của phụ huynh",
        text: "Trường Mầm non Happy Flower cần một website cho thấy không khí thân thiện của trường, chia sẻ tin tức và sự kiện, đồng thời mời phụ huynh tham gia Open Day.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Không khí sinh động, ấm áp của lớp học rất khó truyền tải qua màn hình" },
              { n: "02", t: "Phụ huynh cần xem hoạt động và tin tức mà không phải đọc dài" },
              { n: "03", t: "Trường mới phải nhanh chóng tạo niềm tin với phụ huynh chưa biết đến trường" },
              { n: "04", t: "Người xem cần được dẫn đến một hành động duy nhất: đăng ký Open Day" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Phân tích",
        title: "Từ hành trình của phụ huynh, tìm ra điểm dễ rời đi",
        text: "Nhìn từ lúc vào trang đến lúc đăng ký tham quan, có vài điểm phụ huynh thường dừng lại.",
        blocks: [
          { type: "callout", text: "Nút thắt lớn nhất: phụ huynh phải thấy được không khí của trường, sự kiện Open Day và cách đăng ký ngay ở màn hình đầu tiên." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Vào trang",         d: "Tìm kiếm · mạng xã hội · giới thiệu", c: 2, r: 1 },
              { id: "b", t: "Màn hình đầu",      d: "Banner · Open Day · logo",            c: 2, r: 2 },
              { id: "c", t: "Đọc tin & sự kiện", d: "Hoạt động · hình ảnh · cập nhật",     c: 1, r: 3 },
              { id: "d", t: "Tìm hiểu trường",   d: "Chương trình · giáo viên · địa chỉ",  c: 3, r: 3 },
              { id: "e", t: "Đăng ký / gọi",     d: "Form Open Day · hotline",             c: 2, r: 4, hl: true }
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
        title: "Cam, hồng và xanh lá từ logo bông hoa, dùng đồng nhất trên mọi màn hình",
        text: "Nhận diện phát triển từ logo Happy Flower: cam ấm tạo năng lượng, hồng tươi tạo niềm vui và xanh lá non gợi sự lớn lên. Một hệ chữ thân thiện giúp tiêu đề và tin tức dễ đọc với phụ huynh.",
        blocks: [
          { type: "image", src: "assets/img/website/8gXsCjjY-EDUCATION-Preschool-system.webp", alt: "Hệ thống màu sắc và kiểu chữ" },
          {
            type: "chips",
            items: [
              { v: "Cam và hồng tạo niềm vui và sự ấm áp" },
              { v: "Xanh lá gợi sự phát triển và chăm sóc" },
              { v: "Chữ bo tròn, thân thiện và dễ đọc" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Thiết kế giao diện",
        title: "Để màn hình đầu tiên thể hiện không khí của trường, sự kiện và bước tiếp theo",
        text: "Bố cục được dựng theo ba bước: banner thông báo Open Day, khối tin tức với ảnh thật của các bé, và phần giới thiệu ngắn kể câu chuyện của trường.",
        blocks: [
          {
            type: "module",
            tag: "Bước 1",
            title: "Banner Open Day với sắc cầu vồng",
            text: "Banner cầu vồng rực rỡ cùng ảnh các bé vui đùa và nhãn Open Day rõ ràng cho phụ huynh biết điều đang diễn ra trước khi đọc bất kỳ chữ nào.",
            chips: [
              { k: "Trước", v: "Thông tin sự kiện nằm chìm trong trang" },
              { k: "Sau", v: "Banner Open Day ngay màn hình đầu" },
              { k: "Kết quả", v: "Dễ nhận ra và dễ đăng ký hơn" }
            ],
            img: "assets/img/website/0jNk20Z7-EDUCATION-Preschool-main1.webp"
          },
          {
            type: "module",
            tag: "Bước 2",
            title: "Tin tức và sự kiện kèm ảnh thật",
            text: "Tin tức và hoạt động của trường được trình bày dưới dạng thẻ ảnh với tiêu đề ngắn, để phụ huynh lướt xem các bé đang làm gì mà không cần đọc dài.",
            chips: [
              { k: "Trước", v: "Danh sách tin chỉ có chữ" },
              { k: "Sau", v: "Thẻ ảnh kèm tiêu đề ngắn" },
              { k: "Kết quả", v: "Sinh động và dễ lướt xem hơn" }
            ],
            img: "assets/img/website/rR6Nqtws-EDUCATION-Skills-training-inner.webp"
          },
          {
            type: "module",
            tag: "Bước 3",
            title: "Khoảnh khắc lớp học thật tạo niềm tin",
            text: "Một bức ảnh thật các bé trong lớp khiến trường trở nên chân thực và đáng yêu, giúp phụ huynh mới yên tâm hơn trước khi đến thăm.",
            chips: [
              { k: "Trước", v: "Ảnh stock chung chung" },
              { k: "Sau", v: "Ảnh thật của các bé" },
              { k: "Kết quả", v: "Phụ huynh mới tin tưởng hơn" }
            ],
            img: "assets/img/website/7dDMrhTN-EDUCATION-Preschool-main.webp"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Quy trình & Kết quả",
        title: "Quy trình thiết kế rõ ràng cho một website mầm non",
        text: "Từ dự án này, quy trình đi từ cảm nhận thương hiệu đến hành động của phụ huynh, và có thể dùng lại cho các website giáo dục tiếp theo.",
        blocks: [
          {
            type: "flow",
            items: ["Hiểu thương hiệu", "User flow & wireframe", "Thiết kế giao diện", "Kiểm tra trên mọi thiết bị", "Liên tục cải thiện"]
          },
          {
            type: "metrics",
            items: [
              { k: "Màu chủ đạo", v: "3", d: "Cam, hồng và xanh lá từ logo, dùng trên mọi màn hình" },
              { k: "Hành động chính", v: "2", d: "Đăng ký Open Day hoặc gọi cho trường" }
            ]
          },
          { type: "image", src: "assets/img/website/0jNk20Z7-EDUCATION-Preschool-main1.webp", alt: "Kết quả cuối cùng" }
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