// website retail 1
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-retail-1",
  file: "website-retail-1",
  name: "The Fairy Tale - Retail Website",
  imgs: [
    "assets/img/website/TxWgKqN0-RETAIL-Fashion-accessories-main.webp",
    "assets/img/website/q3nDsqSY-RETAIL-Fashion-accessories-main1.webp"
  ],
  price: 0,
  color: "#f4a9c4",
  dots: ["#f4a9c4"],
  isNew: 1,
  kind: "case",
  brand: "The Fairy Tale",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Retail",

  detail: {
    popup: true,
    eyebrow: "CASE 03 · WEB DESIGN · RETAIL",
    title: "The Fairy Tale",
    lead: "A sweet, playful online shop that makes accessories and plush gifts easy to browse and hard to resist.",
    desc: "Website design for The Fairy Tale, an online shop for fashion accessories and plush gifts. A pastel pink brand identity, a clear product showcase and a simple shopping flow, designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" },
      { k: "Tool", v: "Figma" },
      { k: "Platform", v: "Website · Mobile-first" }
    ],
    hero: "assets/img/website/wNTwZMvC-RETAIL-Fashion-accessories-brand.webp",
    duo: {
      src: "assets/duo/index.html",
      outer: "assets/img/website/fdQKMWsM-RETAIL-Fashion-accessories-outer.webp",
      inner: "assets/img/website/vvkmwSGn-RETAIL-Fashion-accessories-inner.webp",
      portrait: "assets/img/website/vvkmwSGn-RETAIL-Fashion-accessories-inner.webp",
      seated: "assets/img/website/vvkmwSGn-RETAIL-Fashion-accessories-inner.webp",
      standing: "assets/img/website/zVxQknLF-RETAIL-Fashion-accessories-system.webp",
      durability: "assets/img/website/wNTwZMvC-RETAIL-Fashion-accessories-brand.webp",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website The Fairy Tale thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner khuyến mãi, danh mục sản phẩm và các cam kết dịch vụ trong một màn hình.",
        portrait: "Cầm dọc như một cuốn catalogue: bố cục thu gọn như trên tablet, sản phẩm và thương hiệu cuộn dọc dễ xem.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, banner lớn, nút mua hàng ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để lướt sản phẩm ở góc nhìn thoải mái, như đang xem catalogue ngay tại cửa hàng.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu hồng và kiểu chữ nhìn rõ từ xa.",
        durability: "Tông hồng pastel và nét vẽ dễ thương được dùng nhất quán trên mọi màn hình, từ banner đến thẻ sản phẩm và mục cam kết."
      },
      figma:
        "https://www.figma.com/proto/Z0DavSAK0WkHh7EvW6dkHI/phukien_lethengocluan_1711224_t11_lt?node-id=2003-2740&t=IY1FlIhAPCvBhRVV-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2003%3A2740",
      figmaImg: "assets/img/website/Pz4fLHHS-Open-in-Figma.webp",
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A shop full of cute accessories, and a website that must feel as sweet as the products",
        text: "The Fairy Tale sells fashion accessories and plush gifts. The website had to show a wide range of products, build trust with new customers and make buying feel easy.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "A playful, girly brand feeling is hard to keep consistent across many pages" },
              { n: "02", t: "Many product types can make the page crowded and hard to scan" },
              { n: "03", t: "New customers need reasons to trust an online shop: delivery, quality and returns" },
              { n: "04", t: "Promotions should be seen early without hiding the products" }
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
          { type: "callout", text: "Biggest bottleneck: shoppers must see the brand, the current offers and the main product groups on the first screen." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",        d: "Social media · search",         c: 2, r: 1 },
              { id: "b", t: "First screen",        d: "Banner · offers · logo",        c: 2, r: 2 },
              { id: "c", t: "Browse products",     d: "Categories · cards · prices",   c: 1, r: 3 },
              { id: "d", t: "Check trust signals", d: "Delivery · quality · returns",  c: 3, r: 3 },
              { id: "e", t: "Add to cart & order", d: "Cart · checkout",               c: 2, r: 4, hl: true }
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
        title: "Soft pink pastel, applied consistently on every screen",
        text: "The identity is built around a pink palette from light blush to hot pink, with a soft neutral base. A playful script logo with flower details and a single type system keep headings and product text readable.",
        blocks: [
          { type: "image", src: "assets/img/website/zVxQknLF-RETAIL-Fashion-accessories-system.webp", alt: "Color and typography system" },
          {
            type: "chips",
            items: [
              { v: "Pink shades for a sweet, friendly mood" },
              { v: "Neutral base so products stay in focus" },
              { v: "Script logo for personality, simple text for products" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "The first screen shows the brand, the offers and the product groups",
        text: "The layout is built in three steps: a banner with the brand mood, product cards grouped by category, and a row of service promises that builds trust.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with promotions and cute illustrations",
            text: "Plush characters, rainbows and bold promo badges tell shoppers what is on offer before they read a word.",
            chips: [
              { k: "Before", v: "Offers buried below the products" },
              { k: "After", v: "Promo banners on the first screen" },
              { k: "Result", v: "Offers seen right away" }
            ],
            img: "assets/img/website/wNTwZMvC-RETAIL-Fashion-accessories-brand.webp"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "Product cards grouped by category",
            text: "Products are shown as clean cards on a soft background, with short names and clear prices, so shoppers can scan each group quickly.",
            chips: [
              { k: "Before", v: "One long, mixed product list" },
              { k: "After", v: "Groups with cards and short names" },
              { k: "Result", v: "Easier to browse and compare" }
            ],
            img: "assets/img/website/TxWgKqN0-RETAIL-Fashion-accessories-main.webp"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "Service promises that build trust",
            text: "A row of five icons (home delivery, many offers, trusted quality, wide range and free checking) answers the shopper's doubts before they ask.",
            chips: [
              { k: "Before", v: "Policies hidden in the footer" },
              { k: "After", v: "Five promises on the home page" },
              { k: "Result", v: "More trust for new customers" }
            ],
            img: "assets/img/website/q3nDsqSY-RETAIL-Fashion-accessories-main1.webp"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for a retail website",
        text: "The process moves from brand feeling to the shopper's action, and can be reused for future retail websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Test on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Service promises", v: "5", d: "Shown on the home page to build trust" },
              { k: "Key actions", v: "2", d: "Browse products, or order with a few taps" }
            ]
          },
          { type: "image", src: "assets/img/website/q3nDsqSY-RETAIL-Fashion-accessories-main1.webp", alt: "Final result" }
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