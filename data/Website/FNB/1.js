// website fnb 1 - 666 Bottled Water
(function () {
const FIGMA_URL = "https://www.figma.com/proto/o8ddX4tPVJYJmC3JEGesyD/nuockhoang_nuoctinhkhiet666_1927224_t12?node-id=3-738&starting-point-node-id=3%3A738&t=KQYza0xNjaq0ETFE-1";
const FIGMA_IMG = "assets/img/website/Pz4fLHHS-Open-in-Figma.webp";

window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-fnb-1",
  file: "website-fnb-1",
  name: "666 - Website Nước Đóng Chai",
  imgs: [
    "assets/img/website/hRXc0xcx-Fn-B-Bottled-Beverages-main.webp",
    "assets/img/website/gbc9L10c-Fn-B-Bottled-Beverages-main1.webp"
  ],
  price: 0,
  color: "#d9262c",
  dots: ["#d9262c"],
  isNew: 1,
  kind: "case",
  brand: "666",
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
    eyebrow: "CASE 06 · WEB DESIGN · FOOD & BEVERAGE",
    title: "666",
    lead: "Website sạch sẽ, tươi mát, khiến nước đóng chai trở nên tinh khiết, đáng tin và dễ đặt cho gia đình lẫn văn phòng.",
    desc: "Thiết kế website cho nước đóng chai 666: nhận diện xanh dương và đỏ, danh sách sản phẩm theo dung tích bình và luồng đặt hàng đơn giản, thiết kế ưu tiên mobile.",
    meta: [
      { k: "Vai trò", v: "UI/UX Designer" },
      { k: "Thời gian", v: "2025" }
    ],
    hero: "assets/img/website/jk96LpXb-Fn-B-Bottled-Beverages-innner.webp",

    // Link Figma ở cấp detail
    figma: FIGMA_URL,
    figmaUrl: FIGMA_URL,
    figmaImg: FIGMA_IMG,

    duo: {
      src: "assets/duo/index.html",
      outer: "assets/img/website/XZgSC6Rc-Fn-B-Bottled-Beverages-outer.webp",
      inner: "assets/img/website/jk96LpXb-Fn-B-Bottled-Beverages-innner.webp",
      portrait: "assets/img/website/jk96LpXb-Fn-B-Bottled-Beverages-innner.webp",
      seated: "assets/img/website/jk96LpXb-Fn-B-Bottled-Beverages-innner.webp",
      standing: "assets/img/website/KxMYBJ3F-Fn-B-Bottled-Beverages-system.webp",
      durability: "assets/img/website/J0Vwv4s-Fn-B-Bottled-Beverages-brand.webp",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website 666 thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner nước tinh khiết, danh sách sản phẩm theo dung tích và giới thiệu công ty trong một màn hình.",
        portrait: "Cầm dọc như một cuốn catalogue: bố cục thu gọn như trên tablet, các loại bình và chai cuộn dọc dễ xem.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, banner lớn, nút đặt hàng ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem danh sách sản phẩm và giá ở góc nhìn thoải mái, chọn loại nước nhanh hơn.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu xanh, đỏ và kiểu chữ nhìn rõ từ xa.",
        durability: "Xanh dương tươi mát và đỏ nổi bật từ logo 666 được dùng nhất quán trên mọi màn hình, từ banner đến nút đặt hàng."
      },
      figma: FIGMA_URL,
      figmaUrl: FIGMA_URL,
      figmaImg: FIGMA_IMG
    },

    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Bối cảnh & Thách thức",
        title: "Một thương hiệu nước tinh khiết, website phải tươi mát như chính sản phẩm",
        text: "666 bán nước đóng chai nhiều dung tích, từ chai nhỏ đến bình 20 lít. Website cần cho thấy rõ danh mục sản phẩm, tạo niềm tin về chất lượng nước và giúp việc đặt hàng đơn giản.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Nước giữa các thương hiệu trông giống nhau, nên trang phải thể hiện được độ tươi mát và chất lượng" },
              { n: "02", t: "Nhiều dung tích và mức giá dễ khiến danh sách sản phẩm dài và khó chọn" },
              { n: "03", t: "Gia đình và văn phòng cần tìm đúng loại bình và đặt hàng thật nhanh" },
              { n: "04", t: "Phần giới thiệu công ty phải tạo niềm tin mà không làm người xem chậm lại" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Phân tích",
        title: "Từ hành trình của người mua, tìm ra điểm dễ rời đi",
        text: "Nhìn từ lúc vào trang đến lúc đặt hàng, có vài điểm người mua thường dừng lại.",
        blocks: [
          { type: "callout", text: "Nút thắt lớn nhất: người mua phải thấy được thương hiệu, thông điệp chất lượng nước và các dung tích chính ngay ở màn hình đầu tiên." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Vào trang",       d: "Tìm kiếm · mạng xã hội · giới thiệu",  c: 2, r: 1 },
              { id: "b", t: "Màn hình đầu",    d: "Banner · thương hiệu · chất lượng",    c: 2, r: 2 },
              { id: "c", t: "Chọn sản phẩm",   d: "Dung tích bình · giá",                 c: 1, r: 3 },
              { id: "d", t: "Tìm hiểu công ty", d: "Công ty · nguồn nước",                c: 3, r: 3 },
              { id: "e", t: "Đặt hàng / gọi",  d: "Nút đặt hàng · hotline",               c: 2, r: 4, hl: true }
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
        title: "Xanh dương tươi mát cùng đỏ nổi bật, dùng đồng nhất trên mọi màn hình",
        text: "Nhận diện phát triển từ logo 666 màu đỏ với bông hoa vàng. Các sắc xanh mang lại cảm giác nước sạch, còn màu đỏ chỉ dành cho logo và nút đặt hàng. Một hệ chữ đơn giản giúp tên sản phẩm và giá dễ đọc.",
        blocks: [
          { type: "image", src: "assets/img/website/KxMYBJ3F-Fn-B-Bottled-Beverages-system.webp", alt: "Hệ thống màu sắc và kiểu chữ" },
          {
            type: "chips",
            items: [
              { v: "Các sắc xanh tạo cảm giác tinh khiết và tươi mát" },
              { v: "Màu đỏ dành cho logo và nút đặt hàng" },
              { v: "Khoảng trắng thoáng để sản phẩm luôn là tâm điểm" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Thiết kế giao diện",
        title: "Để màn hình đầu tiên thể hiện thương hiệu, chất lượng và các sản phẩm chính",
        text: "Bố cục được dựng theo ba bước: banner tươi mát với thông điệp chất lượng, danh sách sản phẩm nhóm theo dung tích bình, và ảnh thật giúp thương hiệu gần gũi với các gia đình.",
        blocks: [
          {
            type: "module",
            tag: "Bước 1",
            title: "Banner với thông điệp chất lượng",
            text: "Banner xanh dương rực rỡ với logo 666, thông điệp về nước rõ ràng và các chai sản phẩm cho người xem biết thương hiệu mang lại điều gì trước khi cuộn trang.",
            chips: [
              { k: "Trước", v: "Thông điệp chất lượng nằm bên dưới sản phẩm" },
              { k: "Sau", v: "Banner kèm thông điệp ngay màn hình đầu" },
              { k: "Kết quả", v: "Niềm tin có ngay từ cái nhìn đầu tiên" }
            ],
            img: "assets/img/website/gbc9L10c-Fn-B-Bottled-Beverages-main1.webp"
          },
          {
            type: "module",
            tag: "Bước 2",
            title: "Danh sách sản phẩm nhóm theo dung tích",
            text: "Chai nhỏ và bình 20 lít nằm trong các thẻ gọn gàng trên nền trắng, mỗi thẻ có tên ngắn, giá và nút đặt hàng màu đỏ, để người mua so sánh dung tích thật nhanh.",
            chips: [
              { k: "Trước", v: "Một danh sách dài, lẫn lộn" },
              { k: "Sau", v: "Nhóm theo dung tích, có giá và nút" },
              { k: "Kết quả", v: "Dễ so sánh và đặt hàng hơn" }
            ],
            img: "assets/img/website/jk96LpXb-Fn-B-Bottled-Beverages-innner.webp"
          },
          {
            type: "module",
            tag: "Bước 3",
            title: "Ảnh thật đưa thương hiệu đến gần mọi người",
            text: "Ảnh gia đình sum vầy bên chai nước và ảnh người phụ nữ uống nước cho thấy sản phẩm gắn với cuộc sống hằng ngày, khiến thương hiệu trở nên ấm áp và đáng tin.",
            chips: [
              { k: "Trước", v: "Chỉ có ảnh sản phẩm" },
              { k: "Sau", v: "Ảnh sản phẩm kèm ảnh đời thường" },
              { k: "Kết quả", v: "Thương hiệu thân thiện và đáng tin hơn" }
            ],
            img: "assets/img/website/hRXc0xcx-Fn-B-Bottled-Beverages-main.webp"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Quy trình & Kết quả",
        title: "Quy trình thiết kế rõ ràng cho một website đồ uống đóng chai",
        text: "Từ dự án này, quy trình đi từ cảm nhận thương hiệu đến hành động của người mua, và có thể dùng lại cho các website ngành ăn uống tiếp theo.",
        blocks: [
          {
            type: "flow",
            items: ["Hiểu thương hiệu", "User flow & wireframe", "Thiết kế giao diện", "Kiểm tra trên mọi thiết bị", "Liên tục cải thiện"]
          },
          {
            type: "metrics",
            items: [
              { k: "Màu chủ đạo", v: "2", d: "Xanh dương và đỏ, dùng trên mọi màn hình" },
              { k: "Hành động chính", v: "2", d: "Chọn dung tích bình hoặc đặt hàng và gọi hotline" }
            ]
          },
          { type: "image", src: "assets/img/website/gbc9L10c-Fn-B-Bottled-Beverages-main1.webp", alt: "Kết quả cuối cùng" }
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