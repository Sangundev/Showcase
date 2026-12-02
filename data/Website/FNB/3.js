// website fnb 3
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-fnb-3",
  file: "website-fnb-3",
  name: "Chái Nhà Xanh - Vegetarian Restaurant Website",
  imgs: [
    "https://i.ibb.co/PZFPYSsm/Fn-B-vegetarian-restaurant-main.png",
    "https://i.ibb.co/0ySxgcDv/Fn-B-vegetarian-restaurant-main1.png"
  ],
  price: 0,
  color: "#7a4a22",
  dots: ["#7a4a22"],
  isNew: 1,
  kind: "case",
  brand: "Chái Nhà Xanh",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Food & Beverage",

  detail: {
    popup: true,
    eyebrow: "CASE 15 · WEB DESIGN · FOOD & BEVERAGE",
    title: "Chái Nhà Xanh",
    lead: "A warm, homely website that makes vegetarian dishes look rich and inviting, like a meal in a countryside house.",
    desc: "Website design for Chái Nhà Xanh: earthy brown and mustard brand identity, menu showcase and a simple table booking flow, designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" },
    ],
    hero: "https://i.ibb.co/7xWj6y10/Fn-B-vegetarian-restaurant-brand.png",
    duo: {
      src: "assets/duo/index.html",
      outer: "https://i.ibb.co/YBnH9PVP/Fn-B-vegetarian-restaurant-outer.png",
      inner: "https://i.ibb.co/SwyBRpQz/Fn-B-vegetarian-restaurant-inner.png",
      portrait: "https://i.ibb.co/SwyBRpQz/Fn-B-vegetarian-restaurant-inner.png",
      seated: "https://i.ibb.co/SwyBRpQz/Fn-B-vegetarian-restaurant-inner.png",
      standing: "https://i.ibb.co/gFJr9WGP/Fn-B-vegetarian-restaurant-system.png",
      durability: "https://i.ibb.co/7xWj6y10/Fn-B-vegetarian-restaurant-brand.png",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Chái Nhà Xanh thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner không gian quán, thực đơn món chay và form đặt bàn trong một màn hình.",
        portrait: "Cầm dọc như một cuốn thực đơn: bố cục thu gọn như trên tablet, món ăn và không gian quán cuộn dọc dễ đọc.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, tiêu đề lớn, nút đặt bàn ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem thực đơn và hình ảnh món chay ở góc nhìn thoải mái, như đang cầm menu ngay tại quán.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện như một tấm menu đặt trên bàn: bảng màu nâu, vàng và kiểu chữ nhìn rõ từ xa.",
        durability: "Nâu đất, vàng nghệ và kem đào được dùng nhất quán trên mọi màn hình, từ logo chữ đến ảnh món ăn và form đặt bàn."
      },
      figma:
        "https://www.figma.com/proto/TODO",
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A vegetarian house with a homely feeling, and a website that must carry it",
        text: "Chái Nhà Xanh serves vegetarian dishes in a warm, rustic space. The website had to show the place, the dishes and the address, and make people want to book a table.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Vegetarian food must look rich and appetizing, not plain" },
              { n: "02", t: "The homely, countryside feel is hard to show on a screen" },
              { n: "03", t: "A new place needs people to find the address and book fast" },
              { n: "04", t: "Visitors should be guided to one action: book a table" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Analysis",
        title: "From the visitor's journey, find where people may leave",
        text: "Looking at the path from landing on the page to booking a table, there are a few points where visitors tend to stop.",
        blocks: [
          { type: "callout", text: "Biggest bottleneck: visitors must see the place, the signature dishes and the address on the first screen." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",     d: "Search · social media · map",      c: 2, r: 1 },
              { id: "b", t: "First screen",     d: "Logo · space photo · address",     c: 2, r: 2 },
              { id: "c", t: "Look at the menu", d: "Dishes · photos",                  c: 1, r: 3 },
              { id: "d", t: "See the place",    d: "Interior · story · hours",         c: 3, r: 3 },
              { id: "e", t: "Book a table",     d: "Booking form · directions",        c: 2, r: 4, hl: true }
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
        title: "Earthy brown with mustard yellow, used the same way on every screen",
        text: "The identity follows the rustic feeling of the restaurant: deep brown for warmth, mustard yellow for appetite and soft peach cream for calm. A bold serif logo and one clear type system keep headings and menu text readable.",
        blocks: [
          { type: "image", src: "https://i.ibb.co/gFJr9WGP/Fn-B-vegetarian-restaurant-system.png", alt: "Color and typography system" },
          {
            type: "chips",
            items: [
              { v: "Earthy brown for a warm, natural mood" },
              { v: "Mustard yellow for appetite and key actions" },
              { v: "Peach cream background so food photos stand out" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "Make the first screen show the place, the dishes and the booking form",
        text: "The layout is built in three steps: a banner with the restaurant story, a menu with rich food photos, and a simple booking form.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with the place and the brand story",
            text: "A round food photo, the logo and the address tell visitors what the restaurant is like before they read a word.",
            chips: [
              { k: "Before", v: "Address buried at the bottom" },
              { k: "After", v: "Logo and address on the first screen" },
              { k: "Result", v: "Easier to find the place" }
            ],
            img: "https://i.ibb.co/YBnH9PVP/Fn-B-vegetarian-restaurant-outer.png"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "Menu with real food photos",
            text: "Dishes are shown as large photos on a warm background with short names, so vegetarian food looks rich and easy to scan.",
            chips: [
              { k: "Before", v: "Text-only menu" },
              { k: "After", v: "Photos plus short names" },
              { k: "Result", v: "More appetizing, easier to scan" }
            ],
            img: "https://i.ibb.co/7xWj6y10/Fn-B-vegetarian-restaurant-brand.png"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "A simple booking form",
            text: "A short form with a few fields and one clear button lets visitors book a table without leaving the page.",
            chips: [
              { k: "Before", v: "Booking only by phone" },
              { k: "After", v: "Short form on the page" },
              { k: "Result", v: "Easier to book" }
            ],
            img: "https://i.ibb.co/SwyBRpQz/Fn-B-vegetarian-restaurant-inner.png"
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
              { k: "Main colors", v: "3", d: "Brown, mustard and peach cream, used on every screen" },
              { k: "Key actions", v: "2", d: "View the menu, or book a table" }
            ]
          },
          { type: "image", src: "https://i.ibb.co/0ySxgcDv/Fn-B-vegetarian-restaurant-main1.png", alt: "Final result" }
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