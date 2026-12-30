// website retail 4
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-retail-4",
  file: "website-retail-4",
  name: "An Bình Hưng Food - Fresh Food Website",
  imgs: [
    "assets/img/website/G3cs4vJ6-RETAIL-Food-main.webp",
    "assets/img/website/r25NDjh9-RETAIL-Food-main1.webp"
  ],
  price: 0,
  color: "#2e7d32",
  dots: ["#2e7d32"],
  isNew: 1,
  kind: "case",
  brand: "An Bình Hưng Food",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Retail",

  detail: {
    popup: true,
    eyebrow: "CASE 10 · WEB DESIGN · RETAIL",
    title: "An Bình Hưng Food",
    lead: "A fresh, trustworthy website that helps families choose clean, safe food with confidence.",
    desc: "Website design for An Bình Hưng Food, a supplier of meat and fresh food for families. A green and yellow brand identity, a product showcase by category and a clear path to learn more or order, designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" },
      { k: "Tool", v: "Figma" },
      { k: "Platform", v: "Website · Mobile-first" }
    ],
    hero: "assets/img/website/dwr8crgG-RETAIL-Food-brand.webp",
    duo: {
      src: "assets/duo/index.html",
      outer: "assets/img/website/Kxshg511-RETAIL-Food-outer.webp",
      inner: "assets/img/website/vxM5vdNy-RETAIL-Food-inner.webp",
      portrait: "assets/img/website/vxM5vdNy-RETAIL-Food-inner.webp",
      seated: "assets/img/website/vxM5vdNy-RETAIL-Food-inner.webp",
      standing: "assets/img/website/4ndKrr5C-RETAIL-Food-system.webp",
      durability: "assets/img/website/dwr8crgG-RETAIL-Food-brand.webp",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website An Bình Hưng thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner thực phẩm tươi, danh mục sản phẩm và phần giới thiệu trong một màn hình.",
        portrait: "Cầm dọc như một cuốn catalogue: bố cục thu gọn như trên tablet, các nhóm thực phẩm cuộn dọc dễ xem.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, tiêu đề lớn, nút xem chi tiết ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem sản phẩm ở góc nhìn thoải mái, như đang chọn thực phẩm ngay tại quầy.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu xanh lá, vàng và kiểu chữ nhìn rõ từ xa.",
        durability: "Xanh lá và vàng từ logo ABH được dùng nhất quán trên mọi màn hình, từ banner đến khối giới thiệu và nút xem chi tiết."
      },
      figma:
        "https://www.figma.com/proto/JFxPwPWpMHTNXnThPRRgLP/thucpham_vuminhquang?node-id=11-2135&t=qxM89wn9TXV3rTcJ-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=11%3A2135",
      figmaImg: "assets/img/website/Pz4fLHHS-Open-in-Figma.webp",
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A shop of clean food, and a website that must make people feel it is safe and fresh",
        text: "An Bình Hưng Food supplies meat and fresh food for families. The website had to show the product range clearly, build trust in food safety and make people want to learn more.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Food safety is a big worry, so trust must be built early" },
              { n: "02", t: "Many kinds of meat and seafood can make the page crowded" },
              { n: "03", t: "Buyers want to see the real products, not only stock images" },
              { n: "04", t: "Visitors should be guided to one action: view details or order" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Analysis",
        title: "Mapping the buyer's journey to find where people drop off",
        text: "Looking at the path from landing on the page to deciding to order, there are a few points where buyers tend to stop.",
        blocks: [
          { type: "callout", text: "Biggest bottleneck: buyers must see the brand, fresh products and a safety message on the first screen." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",          d: "Search · social media · referral", c: 2, r: 1 },
              { id: "b", t: "First screen",          d: "Banner · logo · fresh products",   c: 2, r: 2 },
              { id: "c", t: "Browse products",       d: "Categories · photos",              c: 1, r: 3 },
              { id: "d", t: "Learn about us",        d: "Quality · safety · story",         c: 3, r: 3 },
              { id: "e", t: "View details or order", d: "Detail page · hotline",            c: 2, r: 4, hl: true }
            ],
            edges: [
              ["a","b"], ["b","c"], ["b","d"], ["c","e"], ["d","e"]
            ]
          }
        ]
      },

      /* ---------- 03 ---------- */
      {
        label: "Brand System",
        title: "Fresh green with warm yellow, applied consistently on every screen",
        text: "The identity grows from the green ABH logo: green for freshness and safety, yellow for warmth and action. A single type system keeps product names and the brand story readable.",
        blocks: [
          { type: "image", src: "assets/img/website/4ndKrr5C-RETAIL-Food-system.webp", alt: "Color and typography system" },
          {
            type: "chips",
            items: [
              { v: "Green for freshness and safety" },
              { v: "Yellow for buttons and calls to action" },
              { v: "Clean, simple text that is easy to read" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "The first screen shows the brand, the fresh products and the next step",
        text: "The layout is built in three steps: a banner with real food, a product block grouped by category, and a short brand story that builds trust.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with real fresh food",
            text: "A green banner with the logo and a photo of fresh meat tells visitors what the brand offers before they read a word.",
            chips: [
              { k: "Before", v: "Generic food images" },
              { k: "After", v: "Real product photos on the first screen" },
              { k: "Result", v: "Freshness is clear right away" }
            ],
            img: "assets/img/website/r25NDjh9-RETAIL-Food-main1.webp"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "Products grouped by category",
            text: "Meat and seafood are shown as clean photo cards with short names, grouped by type, so buyers can scan the range quickly.",
            chips: [
              { k: "Before", v: "One long, mixed list" },
              { k: "After", v: "Groups with photos and short names" },
              { k: "Result", v: "Easier to browse" }
            ],
            img: "assets/img/website/vxM5vdNy-RETAIL-Food-inner.webp"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "A brand story that builds trust",
            text: "A short block with a clear title and a yellow button explains why the brand cares about food safety and invites visitors to read more.",
            chips: [
              { k: "Before", v: "No explanation of quality" },
              { k: "After", v: "Short story with a clear button" },
              { k: "Result", v: "More trust for new buyers" }
            ],
            img: "assets/img/website/Kxshg511-RETAIL-Food-outer.webp"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for a fresh food website",
        text: "The process moves from brand feeling to the buyer's action, and can be reused for future food retail websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Test on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "2", d: "Green and yellow, used on every screen" },
              { k: "Key actions", v: "2", d: "Browse products, or view details and order" }
            ]
          },
          { type: "image", src: "assets/img/website/r25NDjh9-RETAIL-Food-main1.webp", alt: "Final result" }
        ]
      }
    ],
    contact: {
      email: "nguyenngocsang1682@email.com",
      chatLabel: "Zalo",
      chat: "037 405 9466",
      cv: "https://drive.google.com/file/d/1FMXgmO621BJzMf6jBqnUB1yMAn4HtWCn/view",
    },
  },
});