// website fnb 2 - Chay Pick & Eat
(function () {
const FIGMA_URL = "https://www.figma.com/proto/UvzCfz1SzflaxQi72HGjDR/Untitled?node-id=1-2818&t=jZGUgTK6TgfGZ8qY-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A2818";
const FIGMA_IMG = "assets/img/website/Pz4fLHHS-Open-in-Figma.webp";

window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-fnb-2",
  file: "website-fnb-2",
  name: "Chay Pick & Eat - Website Nhà Hàng Chay",
  imgs: [
    "assets/img/website/H0F1QhN-Fn-B-Restaurant-main.webp",
    "assets/img/website/VWVmDPFY-Fn-B-Restaurant-main1.webp"
  ],
  price: 0,
  color: "#6b4a32",
  dots: ["#6b4a32"],
  isNew: 1,
  kind: "case",
  brand: "Chay Pick & Eat",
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
    eyebrow: "CASE 07 · WEB DESIGN · FOOD & BEVERAGE",
    title: "Chay Pick & Eat",
    lead: "Website ấm áp, êm dịu, khiến món chay trở nên tươi ngon và dễ gần ngay từ màn hình đầu tiên.",
    desc: "Thiết kế website cho Chay Pick & Eat: nhận diện màu đất, khu vực giới thiệu không gian nhà hàng và các món đặc trưng, thiết kế ưu tiên mobile.",
    meta: [
      { k: "Vai trò", v: "UI/UX Designer" },
      { k: "Thời gian", v: "2025" }
    ],
    hero: "assets/img/website/Vcdfdm1c-Fn-B-Restaurant-brand.webp",

    // Link Figma ở cấp detail
    figma: FIGMA_URL,
    figmaUrl: FIGMA_URL,
    figmaImg: FIGMA_IMG,

    duo: {
      src: "assets/duo/index.html",
      outer: "assets/img/website/3yjyFDMf-Fn-B-Restaurant-outer.webp",
      inner: "assets/img/website/FqdW6BQn-Fn-B-Restaurant-inner.webp",
      portrait: "assets/img/website/FqdW6BQn-Fn-B-Restaurant-inner.webp",
      seated: "assets/img/website/FqdW6BQn-Fn-B-Restaurant-inner.webp",
      standing: "assets/img/website/h1mQfvQS-Fn-B-Restaurant-system.webp",
      durability: "assets/img/website/Vcdfdm1c-Fn-B-Restaurant-brand.webp",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Chay Pick & Eat thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: không gian nhà hàng, thực đơn chay và các món nổi bật trong một màn hình.",
        portrait: "Cầm dọc như một cuốn thực đơn: bố cục thu gọn như trên tablet, không gian quán và món ăn cuộn dọc dễ đọc.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, tiêu đề lớn, món nổi bật và nút xem thực đơn dễ chạm.",
        seated: "Đặt máy xuống bàn để xem thực đơn và hình ảnh món chay ở góc nhìn thoải mái, như đang cầm menu ngay tại quán.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện như một tấm menu đặt trên bàn: bảng màu nâu và kiểu chữ nhìn rõ từ xa.",
        durability: "Nâu đất, be và kem được dùng nhất quán trên mọi màn hình, từ logo đến ảnh không gian quán và khối món nổi bật."
      },
      figma: FIGMA_URL,
      figmaUrl: FIGMA_URL,
      figmaImg: FIGMA_IMG
    },

    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Bối cảnh & Thách thức",
        title: "Một nhà hàng chay có không gian ấm cúng, website phải khiến người xem muốn ghé thăm",
        text: "Chay Pick & Eat phục vụ các món chay mỗi ngày trong một không gian gỗ ấm áp. Website cần cho thấy quán, các món đặc trưng và lời hứa thương hiệu, để người xem muốn ghé qua.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Món chay phải trông tươi ngon, không được đơn điệu hay nhàm chán" },
              { n: "02", t: "Cảm giác ấm cúng của không gian rất khó truyền tải qua màn hình" },
              { n: "03", t: "Thương hiệu mới cần giải thích ý tưởng thật nhanh: chay mỗi ngày, tươi mỗi ngày" },
              { n: "04", t: "Người xem cần được dẫn đến một hành động duy nhất: xem thực đơn hoặc ghé quán" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Phân tích",
        title: "Từ hành trình của người xem, tìm ra điểm dễ rời đi",
        text: "Nhìn từ lúc vào trang đến lúc quyết định ghé quán, có vài điểm người xem thường dừng lại.",
        blocks: [
          { type: "callout", text: "Nút thắt lớn nhất: người xem phải thấy được thương hiệu, không gian quán và các món đặc trưng ngay ở màn hình đầu tiên." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Vào trang",        d: "Tìm kiếm · mạng xã hội",              c: 2, r: 1 },
              { id: "b", t: "Màn hình đầu",     d: "Logo · ảnh không gian · slogan",      c: 2, r: 2 },
              { id: "c", t: "Xem thực đơn",     d: "Món đặc trưng · hình ảnh",            c: 1, r: 3 },
              { id: "d", t: "Xem không gian",   d: "Nội thất · địa chỉ · giờ mở cửa",     c: 3, r: 3 },
              { id: "e", t: "Ghé quán / đặt",   d: "Chỉ đường hoặc liên hệ",              c: 2, r: 4, hl: true }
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
        title: "Nâu đất và be ấm, dùng đồng nhất trên mọi màn hình",
        text: "Nhận diện bám theo nội thất gỗ của nhà hàng: nâu đậm cho sự bình yên và tin cậy, be ấm và kem cho sự mềm mại. Logo đậm nét kiểu thủ công cùng một hệ chữ rõ ràng giúp tiêu đề và thực đơn dễ đọc.",
        blocks: [
          { type: "image", src: "assets/img/website/h1mQfvQS-Fn-B-Restaurant-system.webp", alt: "Hệ thống màu sắc và kiểu chữ" },
          {
            type: "chips",
            items: [
              { v: "Nâu đất tạo không khí bình yên, tự nhiên" },
              { v: "Be ấm và kem tạo cảm giác ấm cúng" },
              { v: "Logo đậm nét, chữ đơn giản cho thực đơn" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Thiết kế giao diện",
        title: "Để màn hình đầu tiên thể hiện thương hiệu, không gian và các món đặc trưng",
        text: "Bố cục được dựng theo ba bước: banner với không gian nhà hàng, khối món đặc trưng kèm ảnh món ăn thật, và một câu chuyện ngắn giải thích ý tưởng thương hiệu.",
        blocks: [
          {
            type: "module",
            tag: "Bước 1",
            title: "Banner với không gian nhà hàng",
            text: "Ảnh lớn về nội thất gỗ, logo và slogan cho người xem biết quán mang không khí thế nào trước khi đọc bất kỳ chữ nào.",
            chips: [
              { k: "Trước", v: "Ảnh không gian nằm tận cuối trang" },
              { k: "Sau", v: "Ảnh nội thất ngay màn hình đầu" },
              { k: "Kết quả", v: "Không khí hiện rõ ngay lập tức" }
            ],
            img: "assets/img/website/VWVmDPFY-Fn-B-Restaurant-main1.webp"
          },
          {
            type: "module",
            tag: "Bước 2",
            title: "Món đặc trưng với ảnh món ăn thật",
            text: "Khối giới thiệu các món ngon nhất với ảnh thật trên nền nâu đậm, để món chay trông đậm đà và hấp dẫn.",
            chips: [
              { k: "Trước", v: "Thực đơn chỉ có chữ" },
              { k: "Sau", v: "Ảnh kèm tên ngắn gọn" },
              { k: "Kết quả", v: "Hấp dẫn hơn và dễ lướt xem hơn" }
            ],
            img: "assets/img/website/3yjyFDMf-Fn-B-Restaurant-outer.webp"
          },
          {
            type: "module",
            tag: "Bước 3",
            title: "Câu chuyện thương hiệu kể bằng hình ảnh",
            text: "Bộ ảnh ghép về nhà hàng, gian bếp và thực khách giải thích ý tưởng món chay mỗi ngày và khiến thương hiệu trở nên chân thực.",
            chips: [
              { k: "Trước", v: "Một khối chữ dài" },
              { k: "Sau", v: "Ảnh ghép kèm câu chuyện ngắn" },
              { k: "Kết quả", v: "Thương hiệu dễ nhớ hơn" }
            ],
            img: "assets/img/website/FqdW6BQn-Fn-B-Restaurant-inner.webp"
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
              { k: "Màu chủ đạo", v: "3", d: "Nâu, be và kem, dùng trên mọi màn hình" },
              { k: "Hành động chính", v: "2", d: "Xem thực đơn hoặc tìm đường đến quán" }
            ]
          },
          { type: "image", src: "assets/img/website/VWVmDPFY-Fn-B-Restaurant-main1.webp", alt: "Kết quả cuối cùng" }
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