// website retail 2
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-retail-2",
  file: "website-retail-2",
  name: "DKTechs - Technology Retail Website",
  imgs: [
    "assets/img/website/Fbm3BhzG-RETAIL-Electronics-Technology-main.webp",
    "assets/img/website/TDSh1XRh-RETAIL-Electronics-Technology-main1.webp"
  ],
  price: 0,
  color: "#1f5fd1",
  dots: ["#1f5fd1"],
  isNew: 1,
  kind: "case",
  brand: "DKTechs",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Retail",

  detail: {
    popup: true,
    eyebrow: "CASE 04 · WEB DESIGN · RETAIL",
    title: "DKTechs",
    lead: "A clear, trustworthy online store that helps people choose cameras, smart locks and tech devices with confidence.",
    desc: "Website design for DKTechs, an online store for cameras, smart locks, alarms and other tech devices. A blue brand identity with orange accents, a clear category showcase and a row of service promises, designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" },
      { k: "Tool", v: "Figma" },
      { k: "Platform", v: "Website · Mobile-first" }
    ],
    hero: "assets/img/website/XvR80w5-RETAIL-Fashion-accessories-brand.webp",
    duo: {
      src: "assets/duo/index.html",
      outer: "assets/img/website/PvZZk6y5-RETAIL-Fashion-accessories-outer.webp",
      inner: "assets/img/website/cSMFwFt3-RETAIL-Electronics-Technology-inner.webp",
      portrait: "assets/img/website/cSMFwFt3-RETAIL-Electronics-Technology-inner.webp",
      seated: "assets/img/website/cSMFwFt3-RETAIL-Electronics-Technology-inner.webp",
      standing: "assets/img/website/NgHgT2hw-RETAIL-Electronics-Technology-system.webp",
      durability: "assets/img/website/XvR80w5-RETAIL-Fashion-accessories-brand.webp",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website DKTechs thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner khuyến mãi, danh mục thiết bị và các cam kết dịch vụ trong một màn hình.",
        portrait: "Cầm dọc như một cuốn catalogue: bố cục thu gọn như trên tablet, danh mục và sản phẩm cuộn dọc dễ xem.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, banner lớn, nút mua hàng ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để lướt danh mục thiết bị ở góc nhìn thoải mái, so sánh sản phẩm dễ hơn.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu xanh, cam và kiểu chữ nhìn rõ từ xa.",
        durability: "Xanh dương chủ đạo và điểm nhấn cam được dùng nhất quán trên mọi màn hình, từ banner đến mục cam kết dịch vụ."
      },
      figma:
        "https://www.figma.com/proto/SSPEkg4IkrAScliM1X7M12/thuongmaidientu_luongdienky?node-id=1434-858&t=lAmbkjpCRD1MhW4V-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1434%3A858",
      figmaImg: "assets/img/website/Pz4fLHHS-Open-in-Figma.webp",
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A shop with many technical products, and a website that must make them easy to understand",
        text: "DKTechs sells cameras, smart locks, alarms and other tech devices. The website had to show a wide range of products, explain them simply and build trust before customers buy.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Technical products are hard to compare when the page is crowded" },
              { n: "02", t: "Many product groups need a clear way to browse by need" },
              { n: "03", t: "Customers need trust signals: fast delivery, installation, warranty and installments" },
              { n: "04", t: "Promotions should stand out without hiding the product categories" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Analysis",
        title: "Mapping the shopper's journey to find where people drop off",
        text: "Looking at the path from landing on the page to placing an order, there are a few points where shoppers tend to stop.",
        blocks: [
          { type: "callout", text: "Biggest bottleneck: shoppers must see the brand, current offers and the product groups they care about on the first screen." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",        d: "Search · ads · social media",   c: 2, r: 1 },
              { id: "b", t: "First screen",        d: "Banner · offers · categories",  c: 2, r: 2 },
              { id: "c", t: "Browse categories",   d: "Cameras · locks · devices",     c: 1, r: 3 },
              { id: "d", t: "Check trust signals", d: "Delivery · install · warranty", c: 3, r: 3 },
              { id: "e", t: "Order or consult",    d: "Cart · hotline",                c: 2, r: 4, hl: true }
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
        title: "Technology blue with orange accents, applied consistently on every screen",
        text: "The identity is built around a strong blue for trust and technology, with orange accents to highlight offers and actions. A bold logo mark and a single type system keep headings and product text readable.",
        blocks: [
          { type: "image", src: "assets/img/website/NgHgT2hw-RETAIL-Electronics-Technology-system.webp", alt: "Color and typography system" },
          {
            type: "chips",
            items: [
              { v: "Blue for trust and technology" },
              { v: "Orange accents for offers and calls to action" },
              { v: "Bold logo, simple text for product details" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "The first screen shows the brand, the offers and the product groups",
        text: "The layout is built in three steps: a promotional banner, category blocks that guide shoppers by need, and a row of service promises that builds trust.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with promotions and clear categories",
            text: "A bold blue banner with a discount badge tells shoppers what is on offer, and the main categories sit right below it.",
            chips: [
              { k: "Before", v: "Offers mixed with product lists" },
              { k: "After", v: "Promo banner and categories on the first screen" },
              { k: "Result", v: "Offers and groups seen right away" }
            ],
            img: "assets/img/website/Fbm3BhzG-RETAIL-Electronics-Technology-main.webp"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "Category blocks guided by need",
            text: "Icons and short names for Wi-Fi cameras, surveillance cameras, alarms and smart locks let shoppers jump straight to the group they need.",
            chips: [
              { k: "Before", v: "One long, mixed product list" },
              { k: "After", v: "Groups with icons and short names" },
              { k: "Result", v: "Easier to browse by need" }
            ],
            img: "assets/img/website/TDSh1XRh-RETAIL-Electronics-Technology-main1.webp"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "Service promises that build trust",
            text: "Four promises (fast delivery, professional installation, wide range and installment policy) answer the shopper's doubts before they ask.",
            chips: [
              { k: "Before", v: "Policies hidden in the footer" },
              { k: "After", v: "Four promises on the home page" },
              { k: "Result", v: "More trust for new customers" }
            ],
            img: "assets/img/website/XvR80w5-RETAIL-Fashion-accessories-brand.webp"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for a technology retail website",
        text: "The process moves from brand feeling to the shopper's action, and can be reused for future retail websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Test on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Service promises", v: "4", d: "Shown on the home page to build trust" },
              { k: "Key actions", v: "2", d: "Browse by category, or order and consult by hotline" }
            ]
          },
          { type: "image", src: "assets/img/website/TDSh1XRh-RETAIL-Electronics-Technology-main1.webp", alt: "Final result" }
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