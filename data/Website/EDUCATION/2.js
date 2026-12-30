// website education 2 - Anish TOEIC
(function () {
const FIGMA_URL = "https://www.figma.com/proto/vlizzKdxhZwfjnsc0VYkk2/tienganh_holongan_1231025_t8?node-id=1359-466&t=FfYaWbqhcnvDHkEU-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1359%3A466";
const FIGMA_IMG = "assets/img/website/Pz4fLHHS-Open-in-Figma.webp";

window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-education-2",
  file: "website-education-2",
  name: "Anish TOEIC - Website Đào Tạo Kỹ Năng",
  imgs: [
    "assets/img/website/WWmM8jZX-EDUCATION-Preschool-main.webp",
    "assets/img/website/Ps1DKMQJ-EDUCATION-Skills-training-main1.webp"
  ],
  price: 0,
  color: "#1f4e9c",
  dots: ["#1f4e9c"],
  isNew: 1,
  kind: "case",
  brand: "Anish TOEIC",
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
    eyebrow: "CASE 08 · WEB DESIGN · EDUCATION",
    title: "Anish TOEIC",
    lead: "Website rõ ràng, nhiều năng lượng, giúp học viên tin tưởng khoá học, tìm tài liệu ôn tập và đăng ký luyện thi TOEIC.",
    desc: "Thiết kế website cho Anish TOEIC: nhận diện xanh dương và cam, khu vực giới thiệu khoá học và tài liệu, cùng luồng đăng ký đơn giản, thiết kế ưu tiên mobile.",
    meta: [
      { k: "Vai trò", v: "UI/UX Designer" },
      { k: "Thời gian", v: "2025" }
    ],
    hero: "assets/img/website/BVCSt9KN-EDUCATION-Preschool-brand.webp",

    // Link Figma ở cấp detail
    figma: FIGMA_URL,
    figmaUrl: FIGMA_URL,
    figmaImg: FIGMA_IMG,

    duo: {
      src: "assets/duo/index.html",
      outer: "assets/img/website/tPN83TSf-EDUCATION-Skills-training-outer.webp",
      inner: "assets/img/website/jZ4CG1f4-EDUCATION-Skills-training-inner.webp",
      portrait: "assets/img/website/jZ4CG1f4-EDUCATION-Skills-training-inner.webp",
      seated: "assets/img/website/jZ4CG1f4-EDUCATION-Skills-training-inner.webp",
      standing: "assets/img/website/FLv7FQ1C-EDUCATION-Skills-training-system.webp",
      durability: "assets/img/website/BVCSt9KN-EDUCATION-Preschool-brand.webp",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Anish TOEIC thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner khóa học, các bước luyện tập và thư viện tài liệu trong một màn hình.",
        portrait: "Cầm dọc như một cuốn sách luyện thi: bố cục thu gọn như trên tablet, khóa học và tài liệu cuộn dọc dễ đọc.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, tiêu đề lớn, nút đăng ký ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để học viên xem lộ trình và tài liệu ở góc nhìn thoải mái, như đang ngồi ôn bài.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu xanh, cam và kiểu chữ nhìn rõ từ xa.",
        durability: "Xanh dương và điểm nhấn cam từ logo Anish TOEIC được dùng nhất quán trên mọi màn hình, từ banner đến nút đăng ký."
      },
      figma: FIGMA_URL,
      figmaUrl: FIGMA_URL,
      figmaImg: FIGMA_IMG
    },

    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Bối cảnh & Thách thức",
        title: "Một trung tâm TOEIC muốn trông đáng tin cậy, và website phải chứng minh điều đó",
        text: "Anish TOEIC giúp học viên chuẩn bị cho kỳ thi TOEIC. Website cần cho thấy các lớp học thật, giải thích các bước học và khiến việc đăng ký trở nên dễ dàng.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Học viên so sánh nhiều trung tâm, nên niềm tin phải được tạo ra trong vài giây" },
              { n: "02", t: "Khoá học, các bước luyện tập và tài liệu dễ khiến trang rối" },
              { n: "03", t: "Trung tâm mới cần ảnh thật để cho thấy lớp học và học viên thật" },
              { n: "04", t: "Người xem cần được dẫn đến một hành động duy nhất: đăng ký khoá học" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Phân tích",
        title: "Từ hành trình của học viên, tìm ra điểm dễ rời đi",
        text: "Nhìn từ lúc vào trang đến lúc đăng ký, có vài điểm học viên thường dừng lại.",
        blocks: [
          { type: "callout", text: "Nút thắt lớn nhất: học viên phải thấy được cam kết của khoá học, lớp học thật và cách đăng ký ngay ở màn hình đầu tiên." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Vào trang",         d: "Tìm kiếm · mạng xã hội · giới thiệu", c: 2, r: 1 },
              { id: "b", t: "Màn hình đầu",      d: "Banner · khoá học · logo",            c: 2, r: 2 },
              { id: "c", t: "Xem khoá học",      d: "Lộ trình · lịch học · kết quả",       c: 1, r: 3 },
              { id: "d", t: "Xem tài liệu",      d: "Sách · đề luyện tập",                 c: 3, r: 3 },
              { id: "e", t: "Đăng ký / liên hệ", d: "Form đăng ký · hotline",              c: 2, r: 4, hl: true }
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
        title: "Xanh dương tin cậy cùng cam tràn năng lượng, dùng đồng nhất trên mọi màn hình",
        text: "Nhận diện phát triển từ logo Anish TOEIC: xanh dương đậm cho sự tin cậy và học tập, cam cho năng lượng và hành động. Một hệ chữ rõ ràng giúp tiêu đề và thông tin khoá học dễ đọc.",
        blocks: [
          { type: "image", src: "assets/img/website/FLv7FQ1C-EDUCATION-Skills-training-system.webp", alt: "Hệ thống màu sắc và kiểu chữ" },
          {
            type: "chips",
            items: [
              { v: "Xanh dương tạo sự tin cậy và tinh thần học tập" },
              { v: "Cam tạo năng lượng cho nút đăng ký" },
              { v: "Chữ gọn gàng, đơn giản và dễ đọc" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Thiết kế giao diện",
        title: "Để màn hình đầu tiên thể hiện khoá học, con người và bước tiếp theo",
        text: "Bố cục được dựng theo ba bước: banner mạnh mẽ nêu rõ khoá học, khối cho thấy cách học viên luyện tập, và thư viện tài liệu mang lại giá trị cộng thêm.",
        blocks: [
          {
            type: "module",
            tag: "Bước 1",
            title: "Banner với cam kết khoá học và học viên thật",
            text: "Banner xanh dương và cam rực rỡ cùng ảnh học viên thật cho người học biết khoá học mang lại điều gì trước khi đọc bất kỳ chữ nào.",
            chips: [
              { k: "Trước", v: "Thông tin khoá học lẫn với nội dung khác" },
              { k: "Sau", v: "Banner khoá học ngay màn hình đầu" },
              { k: "Kết quả", v: "Ưu đãi hiện rõ ngay lập tức" }
            ],
            img: "assets/img/website/Ps1DKMQJ-EDUCATION-Skills-training-main1.webp"
          },
          {
            type: "module",
            tag: "Bước 2",
            title: "Các bước luyện tập dạng thẻ đơn giản",
            text: "Lộ trình học được chia thành các thẻ ngắn với biểu tượng và vài chữ, để học viên hiểu cách mình sẽ luyện tập mà không cần đọc dài.",
            chips: [
              { k: "Trước", v: "Một khối chữ dài" },
              { k: "Sau", v: "Thẻ ngắn kèm biểu tượng" },
              { k: "Kết quả", v: "Dễ lướt xem và dễ hiểu hơn" }
            ],
            img: "assets/img/website/jZ4CG1f4-EDUCATION-Skills-training-inner.webp"
          },
          {
            type: "module",
            tag: "Bước 3",
            title: "Ảnh thật tạo niềm tin",
            text: "Ảnh lớp học đông đủ và ảnh giáo viên cùng học viên khiến trung tâm trở nên chân thực, giúp học viên mới yên tâm hơn trước khi đăng ký.",
            chips: [
              { k: "Trước", v: "Ảnh stock chung chung" },
              { k: "Sau", v: "Ảnh thật của các lớp học" },
              { k: "Kết quả", v: "Học viên mới tin tưởng hơn" }
            ],
            img: "assets/img/website/tPN83TSf-EDUCATION-Skills-training-outer.webp"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Quy trình & Kết quả",
        title: "Quy trình thiết kế rõ ràng cho một website đào tạo",
        text: "Từ dự án này, quy trình đi từ cảm nhận thương hiệu đến hành động của học viên, và có thể dùng lại cho các website giáo dục tiếp theo.",
        blocks: [
          {
            type: "flow",
            items: ["Hiểu thương hiệu", "User flow & wireframe", "Thiết kế giao diện", "Kiểm tra trên mọi thiết bị", "Liên tục cải thiện"]
          },
          {
            type: "metrics",
            items: [
              { k: "Màu chủ đạo", v: "2", d: "Xanh dương và cam, dùng trên mọi màn hình" },
              { k: "Hành động chính", v: "2", d: "Đăng ký khoá học hoặc xem tài liệu ôn tập" }
            ]
          },
          { type: "image", src: "assets/img/website/Ps1DKMQJ-EDUCATION-Skills-training-main1.webp", alt: "Kết quả cuối cùng" }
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