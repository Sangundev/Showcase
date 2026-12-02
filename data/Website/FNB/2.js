// website fnb 2
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-fnb-2",
  file: "website-fnb-2",
  name: "Chay Pick & Eat - Vegan Restaurant Website",
  imgs: [
    "https://i.ibb.co/H0F1QhN/Fn-B-Restaurant-main.png",
    "https://i.ibb.co/VWVmDPFY/Fn-B-Restaurant-main1.png"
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

  detail: {
    popup: true,
    eyebrow: "CASE 07 · WEB DESIGN · FOOD & BEVERAGE",
    title: "Chay Pick & Eat",
    lead: "A warm, calm website that makes vegan food feel fresh, tasty and welcoming from the very first screen.",
    desc: "Website design for Chay Pick & Eat: earthy brand identity, restaurant space showcase and signature dishes, designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" },
    ],
    hero: "https://i.ibb.co/Vcdfdm1c/Fn-B-Restaurant-brand.png",
    duo: {
      src: "assets/duo/index.html",
      outer: "https://i.ibb.co/3yjyFDMf/Fn-B-Restaurant-outer.png",
      inner: "https://i.ibb.co/FqdW6BQn/Fn-B-Restaurant-inner.png",
      portrait: "https://i.ibb.co/FqdW6BQn/Fn-B-Restaurant-inner.png",
      seated: "https://i.ibb.co/FqdW6BQn/Fn-B-Restaurant-inner.png",
      standing: "https://i.ibb.co/h1mQfvQS/Fn-B-Restaurant-system.png",
      durability: "https://i.ibb.co/Vcdfdm1c/Fn-B-Restaurant-brand.png",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Chay Pick & Eat thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: không gian nhà hàng, thực đơn chay và các món nổi bật trong một màn hình.",
        portrait: "Cầm dọc như một cuốn thực đơn: bố cục thu gọn như trên tablet, không gian quán và món ăn cuộn dọc dễ đọc.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, tiêu đề lớn, món nổi bật và nút xem thực đơn dễ chạm.",
        seated: "Đặt máy xuống bàn để xem thực đơn và hình ảnh món chay ở góc nhìn thoải mái, như đang cầm menu ngay tại quán.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện như một tấm menu đặt trên bàn: bảng màu nâu và kiểu chữ nhìn rõ từ xa.",
        durability: "Nâu đất, be và kem được dùng nhất quán trên mọi màn hình, từ logo đến ảnh không gian quán và khối món nổi bật."
      },
      figma:
        "https://www.figma.com/proto/TODO",
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A vegan restaurant with a cozy space, and a website that must make people want to visit",
        text: "Chay Pick & Eat serves daily vegan dishes in a warm wooden space. The website had to show the place, the signature dishes and the brand promise, and make people want to drop by.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Vegan food must look fresh and tasty, not plain or boring" },
              { n: "02", t: "The cozy feel of the space is hard to show on a screen" },
              { n: "03", t: "A new brand needs to explain its idea quickly: daily vegan, daily fresh" },
              { n: "04", t: "Visitors should be guided to one action: view the menu or visit the restaurant" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Analysis",
        title: "From the visitor's journey, find where people may leave",
        text: "Looking at the path from landing on the page to deciding to visit, there are a few points where visitors tend to stop.",
        blocks: [
          { type: "callout", text: "Biggest bottleneck: visitors must see the brand, the space and the signature dishes on the first screen." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",     d: "Search · social media",           c: 2, r: 1 },
              { id: "b", t: "First screen",     d: "Logo · space photo · slogan",     c: 2, r: 2 },
              { id: "c", t: "Look at the menu", d: "Signature dishes · photos",       c: 1, r: 3 },
              { id: "d", t: "See the place",    d: "Interior · address · hours",      c: 3, r: 3 },
              { id: "e", t: "Visit or order",   d: "Directions or contact",           c: 2, r: 4, hl: true }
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
        title: "Earthy brown and warm beige, used the same way on every screen",
        text: "The identity follows the wooden interior of the restaurant: deep brown for calm and trust, warm beige and cream for softness. A bold, hand-made style logo and one clear type system keep headings and menu text readable.",
        blocks: [
          { type: "image", src: "https://i.ibb.co/h1mQfvQS/Fn-B-Restaurant-system.png", alt: "Color and typography system" },
          {
            type: "chips",
            items: [
              { v: "Earthy brown for a calm, natural mood" },
              { v: "Warm beige and cream for a cozy feel" },
              { v: "Bold logo, simple text for the menu" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "Make the first screen show the brand, the space and the signature dishes",
        text: "The layout is built in three steps: a banner with the restaurant space, a block of signature dishes with real food photos, and a short story that explains the brand idea.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with the restaurant space",
            text: "A large photo of the wooden interior, the logo and the slogan tell visitors what the place feels like before they read a word.",
            chips: [
              { k: "Before", v: "Space photos buried at the bottom" },
              { k: "After", v: "Interior photo on the first screen" },
              { k: "Result", v: "The mood is clear right away" }
            ],
            img: "https://i.ibb.co/VWVmDPFY/Fn-B-Restaurant-main1.png"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "Signature dishes with real food photos",
            text: "A block titled with the best dishes shows real photos on a dark brown background, so vegan food looks rich and appetizing.",
            chips: [
              { k: "Before", v: "Text-only menu" },
              { k: "After", v: "Photos plus short names" },
              { k: "Result", v: "More appetizing, easier to scan" }
            ],
            img: "https://i.ibb.co/3yjyFDMf/Fn-B-Restaurant-outer.png"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "A brand story told with photos",
            text: "A collage of the restaurant, the kitchen and the guests explains the idea of daily vegan food and makes the brand feel real.",
            chips: [
              { k: "Before", v: "A long block of text" },
              { k: "After", v: "Photo collage with a short story" },
              { k: "Result", v: "The brand is easier to remember" }
            ],
            img: "https://i.ibb.co/FqdW6BQn/Fn-B-Restaurant-inner.png"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for a restaurant website",
        text: "From this project, the process goes from brand feeling to the visitor's action, and can be reused for the next food and drink websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Check on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "3", d: "Brown, beige and cream, used on every screen" },
              { k: "Key actions", v: "2", d: "View the menu, or find the restaurant" }
            ]
          },
          { type: "image", src: "https://i.ibb.co/VWVmDPFY/Fn-B-Restaurant-main1.png", alt: "Final result" }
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