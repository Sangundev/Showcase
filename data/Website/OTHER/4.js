// website other 4
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-other-4",
  file: "website-other-4",
  name: "Tâm Sen - Multi-sector Corporate Website",
  imgs: [
    "assets/img/website/bZWxgzT-Other-fields-Multidisciplinary-main.webp",
    "assets/img/website/b5DWkxGw-Other-fields-Multidisciplinary-main1.webp"
  ],
  price: 0,
  color: "#2e8b57",
  dots: ["#2e8b57", "#e8742a"],
  isNew: 1,
  kind: "case",
  brand: "Tâm Sen",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Other fields",

  detail: {
    popup: true,
    eyebrow: "CASE 27 · WEB DESIGN · OTHER FIELDS",
    title: "Tâm Sen",
    lead: "A fresh green website that brings farming, fertilizer and real estate together under one trusted name.",
    desc: "Website design for Tâm Sen Corp, a company working in agriculture, fertilizer and real estate. A green brand identity taken from the lotus logo, clear sections for each business area, real product and project photography, and a simple way to get in touch, designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" },
      { k: "Tool", v: "Figma" },
      { k: "Platform", v: "Website · Mobile-first" }
    ],
    hero: "assets/img/website/Zp8xsfyD-Other-fields-Multidisciplinary-brand.webp",
    duo: {
      src: "assets/duo/index.html",
      outer: "assets/img/website/rfyL7Qnv-Other-fields-Multidisciplinary-outer.webp",
      inner: "assets/img/website/FbdzJf68-Other-fields-Multidisciplinary-inner.webp",
      portrait: "assets/img/website/FbdzJf68-Other-fields-Multidisciplinary-inner.webp",
      seated: "assets/img/website/FbdzJf68-Other-fields-Multidisciplinary-inner.webp",
      standing: "assets/img/website/3yhh59L9-Other-fields-Multidisciplinary-system.webp",
      durability: "assets/img/website/Zp8xsfyD-Other-fields-Multidisciplinary-brand.webp",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Tâm Sen thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner nông nghiệp, các lĩnh vực hoạt động và dự án bất động sản trong một màn hình.",
        portrait: "Cầm dọc như một hồ sơ năng lực: bố cục thu gọn như trên tablet, từng lĩnh vực cuộn dọc dễ đọc.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, các lĩnh vực rõ ràng và nút liên hệ ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem hình ảnh nông sản và dự án ở góc nhìn thoải mái, như đang lật một cuốn catalogue.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu xanh lá, kiểu chữ và logo hoa sen nhìn rõ từ xa.",
        durability: "Xanh lá từ logo Tâm Sen được dùng nhất quán trên mọi màn hình, từ banner đến thẻ sản phẩm và nút liên hệ."
      },
      figma:
        "https://www.figma.com/proto/LHhtR4yvAy7FEHMWR7LQSA/dalinhvuc_tamsen2?node-id=3401-1424&t=9g2fciHkco4VpQrl-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3401%3A1424",
      figmaImg: "assets/img/website/Pz4fLHHS-Open-in-Figma.webp",
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A company working in several fields, and a website that must feel like one clear brand",
        text: "Tâm Sen Corp works in agriculture, fertilizer and real estate. The website had to explain each field simply, keep one consistent look and build trust with very different kinds of customers.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Several business fields can make a website feel scattered" },
              { n: "02", t: "Farmers, buyers and property investors look for very different information" },
              { n: "03", t: "Product and project photos need to feel real to build trust" },
              { n: "04", t: "Visitors should be guided to one action: find their field, then contact the team" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Analysis",
        title: "Mapping each customer's journey to find where people drop off",
        text: "Looking at the path from landing on the page to contacting the company, there are a few points where different customers tend to stop.",
        blocks: [
          { type: "callout", text: "Biggest bottleneck: visitors must see the brand and find their own field within the first screens." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",     d: "Search · social media · referral",    c: 2, r: 1 },
              { id: "b", t: "First screen",     d: "Logo · promise · field menu",         c: 2, r: 2 },
              { id: "c", t: "Pick a field",     d: "Agriculture · fertilizer · property", c: 1, r: 3 },
              { id: "d", t: "See the proof",    d: "Products · projects · videos",        c: 3, r: 3 },
              { id: "e", t: "Contact the team", d: "Phone · message · hotline",           c: 2, r: 4, hl: true }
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
        title: "Fresh green with a lotus accent, applied consistently on every screen",
        text: "The identity grows from the round Tâm Sen logo: fresh green for farming and growth, a warm orange and red lotus accent for energy, and a clean white base that keeps photos of fruit, fields and buildings in focus. A single type system keeps every field readable.",
        blocks: [
          { type: "image", src: "assets/img/website/3yhh59L9-Other-fields-Multidisciplinary-system.webp", alt: "Color and typography system" },
          {
            type: "chips",
            items: [
              { v: "Green for farming and growth" },
              { v: "Warm accent from the lotus logo" },
              { v: "White base so photos stand out" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "The first screens show the brand, each field and the proof",
        text: "The layout is built in three steps: a banner with a real project and the logo, a clear grid for each field, and a proof section with real products and videos.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with a real project",
            text: "A large photo of a real project with the brand logo tells visitors the company is established before they read a word.",
            chips: [
              { k: "Before", v: "Generic stock photos" },
              { k: "After", v: "Real project photo on the first screen" },
              { k: "Result", v: "Trust built right away" }
            ],
            img: "assets/img/website/Zp8xsfyD-Other-fields-Multidisciplinary-brand.webp"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "A clear grid for each field",
            text: "Fruit, fertilizer and property each get their own block with a photo and a short title, so visitors jump straight to what they came for.",
            chips: [
              { k: "Before", v: "All fields mixed in one page" },
              { k: "After", v: "One block per field" },
              { k: "Result", v: "Faster to find the right field" }
            ],
            img: "assets/img/website/FbdzJf68-Other-fields-Multidisciplinary-inner.webp"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "A proof section with products and videos",
            text: "Product cards and an embedded project video show customers real results, with clear links to social channels for quick contact.",
            chips: [
              { k: "Before", v: "Promises with no proof" },
              { k: "After", v: "Photos, video and social links" },
              { k: "Result", v: "More credible, easier to decide" }
            ],
            img: "assets/img/website/rfyL7Qnv-Other-fields-Multidisciplinary-outer.webp"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for a multi-sector company website",
        text: "The process moves from brand feeling to each customer's action, and can be reused for future corporate websites that cover several fields.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Test on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "3", d: "Green, lotus orange and white, used on every screen" },
              { k: "Key actions", v: "2", d: "Find your field, then contact the team" }
            ]
          },
          { type: "image", src: "assets/img/website/b5DWkxGw-Other-fields-Multidisciplinary-main1.webp", alt: "Final result" }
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