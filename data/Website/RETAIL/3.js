// website retail 3
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-retail-3",
  file: "website-retail-3",
  name: "Long Watch - Watch Retail Website",
  imgs: [
    "https://i.ibb.co/hxWfQhDf/RETAIL-Fashion-accessories-main.png",
    "https://i.ibb.co/tpRSLkBf/RETAIL-Jewelry-watches-main1.png"
  ],
  price: 0,
  color: "#c9a227",
  dots: ["#c9a227"],
  isNew: 1,
  kind: "case",
  brand: "Long Watch",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Retail",

  detail: {
    popup: true,
    eyebrow: "CASE 09 · WEB DESIGN · RETAIL",
    title: "Long Watch",
    lead: "A refined, trustworthy website that makes genuine watches feel premium and easy to choose online.",
    desc: "Website design for Long Watch: gold and black brand identity, watch collection by brand and a clear path to buy or consult, designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" },
    ],
    hero: "https://i.ibb.co/8g6sDXhn/RETAIL-Fashion-accessories-brand.png",
    duo: {
      src: "assets/duo/index.html",
      outer: "https://i.ibb.co/4Rnk64B9/RETAIL-Jewelry-watches-outer.png",
      inner: "https://i.ibb.co/gFfXnJJB/RETAIL-Jewelry-watches-inner.png",
      portrait: "https://i.ibb.co/gFfXnJJB/RETAIL-Jewelry-watches-inner.png",
      seated: "https://i.ibb.co/gFfXnJJB/RETAIL-Jewelry-watches-inner.png",
      standing: "https://i.ibb.co/bjkkvN5F/RETAIL-Jewelry-watches-system.png",
      durability: "https://i.ibb.co/8g6sDXhn/RETAIL-Fashion-accessories-brand.png",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Long Watch thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner đồng hồ, thương hiệu chính hãng và bộ sưu tập sản phẩm trong một màn hình.",
        portrait: "Cầm dọc như một cuốn catalogue: bố cục thu gọn như trên tablet, mẫu đồng hồ và thương hiệu cuộn dọc dễ xem.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, thương hiệu nổi bật, nút tư vấn ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem từng mẫu đồng hồ ở góc nhìn thoải mái, như đang xem tủ kính ngay tại cửa hàng.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu vàng nâu và kiểu chữ nhìn rõ từ xa.",
        durability: "Vàng gold, đen và kem được dùng nhất quán trên mọi màn hình, từ logo Long Watch đến banner và thẻ sản phẩm."
      },
      figma:
        "https://www.figma.com/proto/TODO",
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A shop of genuine watches, and a website that must feel premium and trustworthy",
        text: "Long Watch sells genuine watches from famous brands. The website had to show the collection clearly, prove that the products are authentic and make buying feel safe.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Watches are a high-value purchase, so trust matters more than price" },
              { n: "02", t: "Many brands and models can make the product list long and confusing" },
              { n: "03", t: "Buyers worry about fake products and need clear proof of authenticity" },
              { n: "04", t: "Visitors should be guided to one action: consult or buy" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Analysis",
        title: "From the buyer's journey, find where people may leave",
        text: "Looking at the path from landing on the page to placing an order, there are a few points where buyers tend to stop.",
        blocks: [
          { type: "callout", text: "Biggest bottleneck: buyers must see the brand promise, famous watch brands and trust signals on the first screen." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",        d: "Search · ads · social media",    c: 2, r: 1 },
              { id: "b", t: "First screen",        d: "Banner · logo · promise",        c: 2, r: 2 },
              { id: "c", t: "Browse watches",      d: "Brands · models · prices",       c: 1, r: 3 },
              { id: "d", t: "Check trust signals", d: "Genuine · warranty · payment",   c: 3, r: 3 },
              { id: "e", t: "Consult or buy",      d: "Hotline · order",                c: 2, r: 4, hl: true }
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
        title: "Gold, black and warm cream, used the same way on every screen",
        text: "The identity grows from the gold Long Watch logo: gold for quality and trust, black for a premium feel and warm cream for softness. One refined type system keeps watch names and prices readable.",
        blocks: [
          { type: "image", src: "https://i.ibb.co/bjkkvN5F/RETAIL-Jewelry-watches-system.png", alt: "Color and typography system" },
          {
            type: "chips",
            items: [
              { v: "Gold for quality and luxury" },
              { v: "Black and warm cream so watches stay in focus" },
              { v: "Refined text for names and prices" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "Make the first screen show the brand, the watches and the proof of authenticity",
        text: "The layout is built in three steps: a premium banner with featured watches, a brand wall of famous names, and a row of service promises that builds trust.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with featured watches",
            text: "A dark banner with gold text and two featured watches tells buyers what the shop offers before they read a word.",
            chips: [
              { k: "Before", v: "Featured watches mixed in a long list" },
              { k: "After", v: "Premium banner on the first screen" },
              { k: "Result", v: "A strong first impression" }
            ],
            img: "https://i.ibb.co/tpRSLkBf/RETAIL-Jewelry-watches-main1.png"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "A wall of famous watch brands",
            text: "Logos of well-known brands sit in a clean grid, so buyers can see the range and jump straight to the brand they trust.",
            chips: [
              { k: "Before", v: "Brands hidden in a menu" },
              { k: "After", v: "Brand wall on the home page" },
              { k: "Result", v: "Easier to browse by brand" }
            ],
            img: "https://i.ibb.co/4Rnk64B9/RETAIL-Jewelry-watches-outer.png"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "Product cards that are easy to compare",
            text: "Watches are shown as clean cards on a light background with a short name and price, so buyers can compare models quickly.",
            chips: [
              { k: "Before", v: "Crowded product list" },
              { k: "After", v: "Clean cards with name and price" },
              { k: "Result", v: "Easier to compare and choose" }
            ],
            img: "https://i.ibb.co/gFfXnJJB/RETAIL-Jewelry-watches-inner.png"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for a watch retail website",
        text: "From this project, the process goes from brand feeling to the buyer's action, and can be reused for the next premium retail websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Check on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "3", d: "Gold, black and cream, used on every screen" },
              { k: "Key actions", v: "2", d: "Browse by brand, or consult and buy" }
            ]
          },
          { type: "image", src: "https://i.ibb.co/tpRSLkBf/RETAIL-Jewelry-watches-main1.png", alt: "Final result" }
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