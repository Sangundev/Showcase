// website fnb 6
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-fnb-6",
  file: "website-fnb-6",
  name: "YeeTea - Milk Tea Website",
  imgs: [
    "https://i.ibb.co/1GXHCLgZ/Fn-B-Milk-tea-drinks-main.png",
    "https://i.ibb.co/pvSTRkHB/Fn-B-Milk-tea-drinks-main1.png"
  ],
  price: 0,
  color: "#2a5db0",
  dots: ["#2a5db0", "#8fb8f0"],
  isNew: 1,
  kind: "case",
  brand: "YeeTea",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Food & Beverage",

  detail: {
    popup: true,
    eyebrow: "CASE 22 · WEB DESIGN · FOOD & BEVERAGE",
    title: "YeeTea",
    lead: "A fresh, playful blue website that makes milk tea look cool, fun and easy to choose.",
    desc: "Website design for YeeTea milk tea: a blue brand identity with a friendly mascot, a menu with drink photos by category and a simple flow to pick a drink and sign up for offers, designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" },
    ],
    hero: "https://i.ibb.co/rKP0LCSR/Fn-B-Milk-tea-drinks-brand.png",
    duo: {
      src: "assets/duo/index.html",
      outer: "https://i.ibb.co/KckqMWLf/Fn-B-Milk-tea-drinks-outer.png",
      inner: "https://i.ibb.co/h1JGWPVc/Fn-B-Milk-tea-drinks-inner.png",
      portrait: "https://i.ibb.co/h1JGWPVc/Fn-B-Milk-tea-drinks-inner.png",
      seated: "https://i.ibb.co/h1JGWPVc/Fn-B-Milk-tea-drinks-inner.png",
      standing: "https://i.ibb.co/Gf58c9q9/Fn-B-Milk-tea-drinks-system.png",
      durability: "https://i.ibb.co/rKP0LCSR/Fn-B-Milk-tea-drinks-brand.png",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website YeeTea thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner ly trà sữa, thực đơn theo nhóm món và ô đăng ký nhận tin trong một màn hình.",
        portrait: "Cầm dọc như một tấm menu trà sữa: bố cục thu gọn như trên tablet, các món nước cuộn dọc dễ đọc.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, ly trà nổi bật và nút khám phá thực đơn ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem hình ảnh món nước ở góc nhìn thoải mái, như đang chọn món cùng bạn bè.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu xanh dương, kiểu chữ và logo YeeTea nhìn rõ từ xa.",
        durability: "Xanh dương từ logo YeeTea được dùng nhất quán trên mọi màn hình, từ banner đến thẻ món nước và nút khám phá."
      },
      figma:
        "https://www.figma.com/proto/TODO",
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A milk tea brand full of fun, and a website that must feel as fresh as the drinks",
        text: "YeeTea serves milk tea and fruit drinks to a young crowd. The website had to show the colorful drinks, keep the friendly personality of the brand and make choosing a drink quick.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "The freshness and color of the drinks are hard to show on a screen" },
              { n: "02", t: "Many drinks and toppings can make the menu long and confusing" },
              { n: "03", t: "Young customers expect a fun brand, not a plain price list" },
              { n: "04", t: "Visitors should be guided to one action: choose a drink and visit the shop" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Analysis",
        title: "From the customer's journey, find where people may leave",
        text: "Looking at the path from landing on the page to choosing a drink, there are a few points where customers tend to stop.",
        blocks: [
          { type: "callout", text: "Biggest bottleneck: customers must see the brand, a tempting drink and a way into the menu on the first screen." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",       d: "Search · social media · events",     c: 2, r: 1 },
              { id: "b", t: "First screen",       d: "Logo · hero drink · explore button", c: 2, r: 2 },
              { id: "c", t: "Browse the menu",    d: "Categories · photos · prices",       c: 1, r: 3 },
              { id: "d", t: "Meet the brand",     d: "Mascot · team · promotions",         c: 3, r: 3 },
              { id: "e", t: "Order or follow",    d: "Order · sign up for news",           c: 2, r: 4, hl: true }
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
        title: "Fresh blue with soft light tints, used the same way on every screen",
        text: "The identity grows from the YeeTea logo: a confident blue for freshness and trust, light blue tints for a cool, airy feel, and a clean white base so colorful drink photos stay in focus. One bold type system keeps drink names and prices readable.",
        blocks: [
          { type: "image", src: "https://i.ibb.co/Gf58c9q9/Fn-B-Milk-tea-drinks-system.png", alt: "Color and typography system" },
          {
            type: "chips",
            items: [
              { v: "Blue for freshness and trust" },
              { v: "Light tints for a cool, airy feel" },
              { v: "White base so drink photos stand out" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "Make the first screen show the brand, the drinks and a way to explore",
        text: "The layout is built in three steps: a banner with a hero drink and a clear explore button, a menu grid with real drink photos, and a friendly section with the mascot and team.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with a hero drink",
            text: "A big photo of a splashing milk tea on a soft blue background tells visitors what the brand is about before they read a word.",
            chips: [
              { k: "Before", v: "Drink photos mixed in the menu" },
              { k: "After", v: "Hero drink on the first screen" },
              { k: "Result", v: "Thirst built right away" }
            ],
            img: "https://i.ibb.co/KckqMWLf/Fn-B-Milk-tea-drinks-outer.png"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "A menu grid with real drink photos",
            text: "Drinks sit in clean cards with a photo, a short name and a price, grouped by category, so customers can compare and choose quickly.",
            chips: [
              { k: "Before", v: "Text-only menu board" },
              { k: "After", v: "Photo cards with prices" },
              { k: "Result", v: "More appetizing, easier to scan" }
            ],
            img: "https://i.ibb.co/h1JGWPVc/Fn-B-Milk-tea-drinks-inner.png"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "A friendly section with the mascot and team",
            text: "A photo of the real team with the YeeTea mascot and an event banner gives the brand a human face and invites visitors to explore more.",
            chips: [
              { k: "Before", v: "Brand story as plain text" },
              { k: "After", v: "Team photo with the mascot" },
              { k: "Result", v: "A warmer, more memorable brand" }
            ],
            img: "https://i.ibb.co/rKP0LCSR/Fn-B-Milk-tea-drinks-brand.png"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for a milk tea website",
        text: "From this project, the process goes from brand feeling to the customer's action, and can be reused for the next food and drink websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Check on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "3", d: "Blue, light blue and white, used on every screen" },
              { k: "Key actions", v: "2", d: "Explore the menu, or sign up for news" }
            ]
          },
          { type: "image", src: "https://i.ibb.co/pvSTRkHB/Fn-B-Milk-tea-drinks-main1.png", alt: "Final result" }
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
});s