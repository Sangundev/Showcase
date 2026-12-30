// website fnb beer 1
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-fnb-beer-1",
  file: "website-fnb-beer-1",
  name: "Bảo Anh - Hanoi Draft Beer Website",
  imgs: [
    "assets/img/website/yFQy1bSB-Fn-B-beer-main.webp",
    "assets/img/website/9m3c7T5p-Fn-B-beer-main1.webp"
  ],
  price: 0,
  color: "#f2b705",
  dots: ["#f2b705", "#c8281e"],
  isNew: 1,
  kind: "case",
  brand: "Bảo Anh",
  fit: "iPhone Duo",
  label: "Web design",
  field: "F&B Beer",

  detail: {
    popup: true,
    eyebrow: "CASE 41 · WEB DESIGN · F&B BEER",
    title: "Bảo Anh",
    lead: "A warm yellow and red website that brings the lively feeling of Hanoi draft beer to every screen.",
    desc: "Website design for Bảo Anh Bia Hơi Hà Nội, a draft beer restaurant of Habeco. The golden yellow and red identity comes from the round logo, backed by large photos of beer and Hanoi-style dishes, a food corner with a clear menu, promotions, and a simple way to find the restaurant and book a table. Designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" }
    ],
    hero: "assets/img/website/zVgTfYRd-Fn-B-beer-brand.webp",
    duo: {
      src: "assets/duo/index.html",
      outer: "assets/img/website/8nWNG7r8-Fn-B-beer-outer.webp",
      inner: "assets/img/website/F4KkpBrP-Fn-B-beer-inner.webp",
      portrait: "assets/img/website/F4KkpBrP-Fn-B-beer-inner.webp",
      seated: "assets/img/website/F4KkpBrP-Fn-B-beer-inner.webp",
      standing: "assets/img/website/nqzqXXsV-Fn-B-beer-system.webp",
      durability: "assets/img/website/zVgTfYRd-Fn-B-beer-brand.webp",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Bảo Anh thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner bia hơi, góc ẩm thực và khuyến mãi trong một màn hình.",
        portrait: "Cầm dọc như một cuốn thực đơn: bố cục thu gọn như trên tablet, các món ăn cuộn dọc dễ xem.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, ảnh món ăn lớn và nút đặt bàn ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem thực đơn và hình ảnh quán ở góc nhìn thoải mái, như đang lật một cuốn menu.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu vàng, đỏ và nâu, kiểu chữ và logo Bảo Anh nhìn rõ từ xa.",
        durability: "Vàng và đỏ từ logo Bảo Anh được dùng nhất quán trên mọi màn hình, từ banner đến thẻ món ăn và nút đặt bàn."
      },
      figma:
        "https://www.figma.com/proto/p06yrWVlYtWGYPVqydEArV/amthuc_tranquangnam?node-id=1734-278&t=P7zk7oWGrMaNVrcO-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1734%3A278",
      figmaImg: "assets/img/website/Pz4fLHHS-Open-in-Figma.webp"
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A draft beer restaurant, and a website that must feel lively and full of Hanoi flavor",
        text: "Bảo Anh serves Hanoi draft beer and street-style dishes. Customers choose a place by mood, so the website had to show the atmosphere, present the food clearly and make finding and booking a table easy.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Beer and food are chosen by look and mood, so photos must be large and tempting" },
              { n: "02", t: "Customers want to see the menu and the feeling of the place before they visit" },
              { n: "03", t: "Promotions change often, so they must be easy to see and easy to update" },
              { n: "04", t: "Visitors should be guided to one action: choose a dish and book a table" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Analysis",
        title: "From the customer’s journey, find where people may leave",
        text: "Looking at the path from landing on the page to booking a table, there are a few points where customers tend to stop.",
        blocks: [
          { type: "callout", text: "Biggest bottleneck: customers must see tempting food and beer, plus where the restaurant is, on the first screens." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",     d: "Search · social media · referral",   c: 2, r: 1 },
              { id: "b", t: "First screen",     d: "Logo · beer photo · booking button", c: 2, r: 2 },
              { id: "c", t: "Browse the menu",  d: "Dishes · beer · prices",             c: 1, r: 3 },
              { id: "d", t: "Check promotions", d: "Offers · events · location",         c: 3, r: 3 },
              { id: "e", t: "Book a table",     d: "Booking button · map · message",     c: 2, r: 4, hl: true }
            ],
            edges: [
              ["a", "b"], ["b", "c"], ["b", "d"], ["c", "e"], ["d", "e"]
            ]
          }
        ]
      },

      /* ---------- 03 ---------- */
      {
        label: "Brand System",
        title: "Golden yellow with red and brown, used the same way on every screen",
        text: "The identity grows from the round Bảo Anh logo: a golden yellow for beer and cheerfulness, a red accent for key highlights, and warm browns for a classic Hanoi feeling. One clear type system keeps dish names and headings easy to read.",
        blocks: [
          { type: "image", src: "assets/img/website/nqzqXXsV-Fn-B-beer-system.webp", alt: "Color and typography system of the Bảo Anh website" },
          {
            type: "chips",
            items: [
              { v: "Golden yellow for beer and cheerfulness" },
              { v: "Red for key highlights" },
              { v: "Warm browns for a classic Hanoi feeling" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "Make the first screens show the beer, the food and how to book",
        text: "The layout is built in three steps: a banner with real beer, a food and promotion section, and a food corner with a clear menu.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with real beer",
            text: "A large photo of a beer tower and a poured glass, with the logo and a booking button, tells customers what the place offers before they read a word.",
            chips: [
              { k: "Before", v: "Small photos in a list" },
              { k: "After", v: "Real beer photo on the first screen" },
              { k: "Result", v: "Mood set right away" }
            ],
            img: "assets/img/website/zVgTfYRd-Fn-B-beer-brand.webp"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "Food and promotions on one page",
            text: "Photos of beer and Hanoi-style dishes sit next to a clear promotion block with a date and a call to action, so customers see what is on offer today.",
            chips: [
              { k: "Before", v: "Promotions hidden in a separate page" },
              { k: "After", v: "Food and offers on the same screen" },
              { k: "Result", v: "More attention to promotions" }
            ],
            img: "assets/img/website/8nWNG7r8-Fn-B-beer-outer.webp"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "A food corner with a clear menu",
            text: "A framed “Food corner” shows the dishes as a neat grid with photos and names, followed by a lively banner with the brand characters.",
            chips: [
              { k: "Before", v: "A text-only menu list" },
              { k: "After", v: "A photo grid of dishes in one frame" },
              { k: "Result", v: "Faster to choose, more bookings" }
            ],
            img: "assets/img/website/F4KkpBrP-Fn-B-beer-inner.webp"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for a restaurant website",
        text: "From this project, the process goes from brand feeling to the customer’s action, and can be reused for the next restaurant and beer garden websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Check on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "3", d: "Yellow, red and brown, used on every screen" },
              { k: "Key actions", v: "2", d: "Choose a dish, then book a table" }
            ]
          },
          { type: "image", src: "assets/img/website/9m3c7T5p-Fn-B-beer-main1.webp", alt: "Final result of the Bảo Anh website" }
        ]
      }
    ],
    contact: {
      email: "nguyenngocsang1682@gmail.com",
      chatLabel: "Zalo",
      chat: "037 405 9466",
      cv: "https://drive.google.com/file/d/1FMXgmO621BJzMf6jBqnUB1yMAn4HtWCn/view"
    }
  }
});