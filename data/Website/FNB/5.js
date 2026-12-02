// website fnb 5
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-fnb-5",
  file: "website-fnb-5",
  name: "Gia Khang - Coffee & Tea Website",
  imgs: [
    "https://i.ibb.co/ZpS7wHkK/Fn-B-coffee-main.png",
    "https://i.ibb.co/5xvQVKzz/Fn-B-coffee-main1.png"
  ],
  price: 0,
  color: "#8a3b1f",
  dots: ["#8a3b1f", "#b8433d"],
  isNew: 1,
  kind: "case",
  brand: "Gia Khang",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Food & Beverage",

  detail: {
    popup: true,
    eyebrow: "CASE 21 · WEB DESIGN · FOOD & BEVERAGE",
    title: "Gia Khang",
    lead: "A warm, welcoming website that makes a neighborhood coffee and tea shop feel cozy and easy to order from.",
    desc: "Website design for Gia Khang Coffee & Tea: a brown and red brand identity taken from the shop sign, a cozy space gallery, a menu with drink photos and a simple flow to choose a drink and visit, designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" },
    ],
    hero: "https://i.ibb.co/FbqDqY0B/Fn-B-coffee-brand.png",
    duo: {
      src: "assets/duo/index.html",
      outer: "https://i.ibb.co/qFMvKp40/Fn-B-coffee-outer.png",
      inner: "https://i.ibb.co/jZHPqJBQ/Fn-B-coffee-inner.png",
      portrait: "https://i.ibb.co/jZHPqJBQ/Fn-B-coffee-inner.png",
      seated: "https://i.ibb.co/jZHPqJBQ/Fn-B-coffee-inner.png",
      standing: "https://i.ibb.co/wFPCqtKX/Fn-B-coffee-system.png",
      durability: "https://i.ibb.co/FbqDqY0B/Fn-B-coffee-brand.png",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Gia Khang Coffee & Tea thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner chào mừng, thực đơn có hình món và không gian quán trong một màn hình.",
        portrait: "Cầm dọc như một cuốn menu quán cà phê: bố cục thu gọn như trên tablet, các món nước cuộn dọc dễ đọc.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, ưu đãi nổi bật và các món nước dễ chọn bằng một tay.",
        seated: "Đặt máy xuống bàn để xem không gian quán và hình ảnh món nước ở góc nhìn thoải mái, như đang ngồi chọn món tại quán.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu nâu và đỏ, kiểu chữ và logo tròn nhìn rõ từ xa.",
        durability: "Nâu và đỏ từ bảng hiệu Gia Khang được dùng nhất quán trên mọi màn hình, từ banner đến thẻ món nước và nút chọn món."
      },
      figma:
        "https://www.figma.com/proto/TODO",
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A neighborhood coffee and tea shop with a friendly feel, and a website that must feel just as warm",
        text: "Gia Khang Coffee & Tea serves coffee and tea in a cozy corner space. The website had to show the shop's personality, present the menu clearly and make people want to visit.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "The cozy feel of the shop is hard to show on a screen" },
              { n: "02", t: "A paper-style menu can feel dense and hard to scan on a phone" },
              { n: "03", t: "Customers look for offers and prices before they decide to visit" },
              { n: "04", t: "Visitors should be guided to one action: pick a drink and come to the shop" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Analysis",
        title: "From the customer's journey, find where people may leave",
        text: "Looking at the path from landing on the page to visiting the shop, there are a few points where customers tend to stop.",
        blocks: [
          { type: "callout", text: "Biggest bottleneck: customers must see the shop's mood, an offer and the drinks on the first screens." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",       d: "Search · social media · map",         c: 2, r: 1 },
              { id: "b", t: "First screen",       d: "Logo · offer · drink photo",          c: 2, r: 2 },
              { id: "c", t: "Browse the menu",    d: "Coffee · tea · photos · prices",      c: 1, r: 3 },
              { id: "d", t: "See the space",      d: "Gallery · address · opening hours",   c: 3, r: 3 },
              { id: "e", t: "Order or visit",     d: "Order button · directions",           c: 2, r: 4, hl: true }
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
        title: "Coffee brown with a warm red, used the same way on every screen",
        text: "The identity grows from the round Gia Khang sign: deep brown for coffee and comfort, warm red for energy and offers, and a soft cream base so drink photos stay in focus. One clear type system keeps drink names and prices readable.",
        blocks: [
          { type: "image", src: "https://i.ibb.co/wFPCqtKX/Fn-B-coffee-system.png", alt: "Color and typography system" },
          {
            type: "chips",
            items: [
              { v: "Brown for coffee and comfort" },
              { v: "Red for energy and offers" },
              { v: "Cream base so drink photos stand out" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "Make the first screens show the shop, the offer and the drinks",
        text: "The layout is built in three steps: a banner with the shop's welcome and a clear offer, a menu with drink photos, and a gallery of the cozy space.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with a welcome and an offer",
            text: "A warm welcome, a bold offer price and a photo of a cold drink tell visitors what the shop offers before they read a word.",
            chips: [
              { k: "Before", v: "Offers hidden in the menu" },
              { k: "After", v: "Offer on the first screen" },
              { k: "Result", v: "Interest built right away" }
            ],
            img: "https://i.ibb.co/FbqDqY0B/Fn-B-coffee-brand.png"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "A menu with drink photos",
            text: "Drinks sit in clean cards with a photo, a short name and a price, so customers can compare and choose quickly.",
            chips: [
              { k: "Before", v: "Text-only paper menu" },
              { k: "After", v: "Photo cards with prices" },
              { k: "Result", v: "More appetizing, easier to scan" }
            ],
            img: "https://i.ibb.co/jZHPqJBQ/Fn-B-coffee-inner.png"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "A gallery of the cozy space",
            text: "Photos of the shop's seats, plants and corners show the atmosphere, so customers can picture themselves sitting there.",
            chips: [
              { k: "Before", v: "A single photo of the shop" },
              { k: "After", v: "A gallery with carousel" },
              { k: "Result", v: "Stronger reason to visit" }
            ],
            img: "https://i.ibb.co/qFMvKp40/Fn-B-coffee-outer.png"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for a coffee and tea shop website",
        text: "From this project, the process goes from brand feeling to the customer's action, and can be reused for the next cafe and drink websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Check on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "3", d: "Brown, red and cream, used on every screen" },
              { k: "Key actions", v: "2", d: "Choose a drink, or visit the shop" }
            ]
          },
          { type: "image", src: "https://i.ibb.co/5xvQVKzz/Fn-B-coffee-main1.png", alt: "Final result" }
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