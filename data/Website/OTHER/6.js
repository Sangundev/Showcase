// website other 6
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-other-6",
  file: "website-other-6",
  name: "Ginseng - Premium Ginseng Website",
  imgs: [
    "https://i.ibb.co/35y8SBrr/Other-fields-Ginseng-main.png",
    "https://i.ibb.co/YT3n9JJb/Other-fields-Ginseng-main1.png"
  ],
  price: 0,
  color: "#1f5d3a",
  dots: ["#1f5d3a", "#c8a24a"],
  isNew: 1,
  kind: "case",
  brand: "Ginseng",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Other fields",

  detail: {
    popup: true,
    eyebrow: "CASE 29 · WEB DESIGN · OTHER FIELDS",
    title: "Ginseng",
    lead: "A calm, trustworthy website that presents ginseng as a premium gift for health and care.",
    desc: "Website design for a ginseng brand: a deep green and gold identity, clear product cards with origin and use, gift box collections, and a simple way to order or ask for advice, designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" },
    ],
    hero: "https://i.ibb.co/jkY8MKLB/Other-fields-Ginseng-brand.png",
    duo: {
      src: "assets/duo/index.html",
      outer: "https://i.ibb.co/8ntVJMY9/Other-fields-Ginseng-outer.png",
      inner: "https://i.ibb.co/7tvb1kmx/Other-fields-Ginseng-inner.png",
      portrait: "https://i.ibb.co/7tvb1kmx/Other-fields-Ginseng-inner.png",
      seated: "https://i.ibb.co/7tvb1kmx/Other-fields-Ginseng-inner.png",
      standing: "https://i.ibb.co/KcYg6FXr/Other-fields-Ginseng-system.png",
      durability: "https://i.ibb.co/35y8SBrr/Other-fields-Ginseng-main.png",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Ginseng thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner sản phẩm, các dòng sâm và bộ quà tặng trong một màn hình.",
        portrait: "Cầm dọc như một cuốn catalogue: bố cục thu gọn như trên tablet, các dòng sản phẩm cuộn dọc dễ xem.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, thẻ sản phẩm lớn và nút đặt hàng ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem hình ảnh sản phẩm ở góc nhìn thoải mái, như đang cầm một hộp quà trên tay.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu xanh lá đậm, vàng gold, kiểu chữ và logo nhìn rõ từ xa.",
        durability: "Xanh lá đậm và vàng gold được dùng nhất quán trên mọi màn hình, từ banner đến thẻ sản phẩm và nút đặt hàng."
      },
      figma:
        "https://www.figma.com/proto/TODO",
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A ginseng brand, and a website that must feel premium and trustworthy",
        text: "Ginseng is a product people buy for health and as a gift, so trust matters more than price. The website had to show origin and quality clearly, explain each product simply and make ordering easy.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Ginseng products look similar, so each one needs a clear name, origin and use" },
              { n: "02", t: "Customers want proof of quality before they spend on a health product" },
              { n: "03", t: "Many visitors buy gifts, so gift boxes must be easy to find and compare" },
              { n: "04", t: "Visitors should be guided to one action: pick a product and order or ask for advice" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Analysis",
        title: "From the customer's journey, find where people may leave",
        text: "Looking at the path from landing on the page to placing an order, there are a few points where customers tend to stop.",
        blocks: [
          { type: "callout", text: "Biggest bottleneck: customers must see the product quality and a clear way to order on the first screens." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",       d: "Search · social media · referral",     c: 2, r: 1 },
              { id: "b", t: "First screen",       d: "Logo · product photo · order button",  c: 2, r: 2 },
              { id: "c", t: "Browse products",    d: "Dried ginseng · extract · tea",        c: 1, r: 3 },
              { id: "d", t: "Check gift boxes",   d: "Collections · sizes · prices",         c: 3, r: 3 },
              { id: "e", t: "Order or get advice", d: "Order button · message",              c: 2, r: 4, hl: true }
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
        title: "Deep green with a gold accent, used the same way on every screen",
        text: "The identity grows from the feeling of the product: deep green for nature and trust, gold for a premium touch, and a warm white base so product photos stay in focus. One clear type system keeps product names and prices easy to read.",
        blocks: [
          { type: "image", src: "https://i.ibb.co/KcYg6FXr/Other-fields-Ginseng-system.png", alt: "Color and typography system" },
          {
            type: "chips",
            items: [
              { v: "Deep green for nature and trust" },
              { v: "Gold for a premium touch" },
              { v: "Warm white base so product photos stand out" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "Make the first screens show the product, its quality and how to order",
        text: "The layout is built in three steps: a banner with the hero product, a product grid with clear photos, and a gift box collection with visible prices.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with the hero product",
            text: "A large photo of the product, with the logo and an order button, tells customers what the brand sells before they read a word.",
            chips: [
              { k: "Before", v: "Small photos in a list" },
              { k: "After", v: "Hero product photo on the first screen" },
              { k: "Result", v: "Trust built right away" }
            ],
            img: "https://i.ibb.co/jkY8MKLB/Other-fields-Ginseng-brand.png"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "A product grid with clear photos",
            text: "Each product gets a card with a photo, a short name and its use, so customers choose the one they need.",
            chips: [
              { k: "Before", v: "A text-only product list" },
              { k: "After", v: "One photo card per product" },
              { k: "Result", v: "Faster to find the right product" }
            ],
            img: "https://i.ibb.co/7tvb1kmx/Other-fields-Ginseng-inner.png"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "A gift box collection with visible prices",
            text: "Each gift box shows a photo, what is inside and its price, so a customer who likes a box can order right away.",
            chips: [
              { k: "Before", v: "Gift options hidden in the menu" },
              { k: "After", v: "A collection with price on every card" },
              { k: "Result", v: "More orders, less searching" }
            ],
            img: "https://i.ibb.co/8ntVJMY9/Other-fields-Ginseng-outer.png"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for a premium product website",
        text: "From this project, the process goes from brand feeling to the customer's action, and can be reused for the next health and gift product websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Check on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "3", d: "Deep green, gold and warm white, used on every screen" },
              { k: "Key actions", v: "2", d: "Pick a product, then order or ask for advice" }
            ]
          },
          { type: "image", src: "https://i.ibb.co/YT3n9JJb/Other-fields-Ginseng-main1.png", alt: "Final result" }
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