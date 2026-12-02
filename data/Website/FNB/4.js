// website fnb 4
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-fnb-4",
  file: "website-fnb-4",
  name: "Seoul One - Spicy Noodle Website",
  imgs: [
    "https://i.ibb.co/Z1RWDBzx/Fn-B-Fast-Food-main.png",
    "https://i.ibb.co/wrhfWzgx/Fn-B-Fast-Food-main1.png"
  ],
  price: 0,
  color: "#d7191f",
  dots: ["#d7191f"],
  isNew: 1,
  kind: "case",
  brand: "Seoul One",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Food & Beverage",

  detail: {
    popup: true,
    eyebrow: "CASE 16 · WEB DESIGN · FOOD & BEVERAGE",
    title: "Seoul One",
    lead: "A bold, fiery website that makes Korean spicy noodles look hot, fun and easy to order.",
    desc: "Website design for Seoul One: red and yellow brand identity, menu by spice level and a simple search and ordering flow, designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" },
    ],
    hero: "https://i.ibb.co/nq3Xjn9R/Fn-B-Fast-Food-brand.png",
    duo: {
      src: "assets/duo/index.html",
      outer: "https://i.ibb.co/zVWNkLfb/Fn-B-Fast-Food-outer.png",
      inner: "https://i.ibb.co/qM129twj/Fn-B-Fast-Food-inner.png",
      portrait: "https://i.ibb.co/qM129twj/Fn-B-Fast-Food-inner.png",
      seated: "https://i.ibb.co/qM129twj/Fn-B-Fast-Food-inner.png",
      standing: "https://i.ibb.co/XrRdstpH/Fn-B-Fast-Food-system.png",
      durability: "https://i.ibb.co/nq3Xjn9R/Fn-B-Fast-Food-brand.png",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Seoul One thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner món nóng, thực đơn mì cay và danh sách chi nhánh trong một màn hình.",
        portrait: "Cầm dọc như một cuốn thực đơn: bố cục thu gọn như trên tablet, các món mì cay cuộn dọc dễ đọc.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, ô tìm kiếm lớn, nút gọi món ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem thực đơn và hình ảnh món ăn ở góc nhìn thoải mái, như đang cầm menu ngay tại quán.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện như một tấm menu đặt trên bàn: bảng màu đỏ, vàng và kiểu chữ nhìn rõ từ xa.",
        durability: "Đỏ lửa và vàng từ logo Seoul One được dùng nhất quán trên mọi màn hình, từ banner đến thẻ món ăn và ô tìm kiếm."
      },
      figma:
        "https://www.figma.com/proto/TODO",
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A spicy noodle brand full of energy, and a website that must feel as hot as the food",
        text: "Seoul One serves Korean spicy noodles in seven spice levels. The website had to show the dishes, the branches and the fun personality of the brand, and make ordering quick.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "The heat and energy of the food are hard to show on a screen" },
              { n: "02", t: "Many dishes and spice levels can make the menu long and confusing" },
              { n: "03", t: "Customers need to find a nearby branch and its hotline fast" },
              { n: "04", t: "Visitors should be guided to one action: choose a dish and order" }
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
          { type: "callout", text: "Biggest bottleneck: customers must see the brand, the signature dishes and a way to search the menu on the first screen." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",      d: "Search · social media · map",    c: 2, r: 1 },
              { id: "b", t: "First screen",      d: "Logo · hot dish · search bar",   c: 2, r: 2 },
              { id: "c", t: "Browse the menu",   d: "Noodles · hotpot · photos",      c: 1, r: 3 },
              { id: "d", t: "Find a branch",     d: "Address · hotline",              c: 3, r: 3 },
              { id: "e", t: "Order or call",     d: "Order button · hotline",         c: 2, r: 4, hl: true }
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
        title: "Fiery red with sunny yellow, used the same way on every screen",
        text: "The identity grows from the cheerful Seoul One mascot: bright red for heat and appetite, yellow for fun and energy, and a warm cream base so food photos stay in focus. One bold type system keeps dish names and prices readable.",
        blocks: [
          { type: "image", src: "https://i.ibb.co/XrRdstpH/Fn-B-Fast-Food-system.png", alt: "Color and typography system" },
          {
            type: "chips",
            items: [
              { v: "Red for heat and appetite" },
              { v: "Yellow for energy and highlights" },
              { v: "Cream base so food photos stand out" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "Make the first screen show the brand, the dishes and a way to search",
        text: "The layout is built in three steps: a banner with the hot dish and the mascot, a search bar with quick categories, and a menu grid with real food photos.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with the hot dish and the mascot",
            text: "A big photo of a steaming hotpot, a red background and the cheerful mascot tell visitors what the brand is about before they read a word.",
            chips: [
              { k: "Before", v: "Dish photos mixed in the menu" },
              { k: "After", v: "Hero dish on the first screen" },
              { k: "Result", v: "Appetite built right away" }
            ],
            img: "https://i.ibb.co/nq3Xjn9R/Fn-B-Fast-Food-brand.png"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "A search bar with quick categories",
            text: "A large search bar and category buttons like spicy kimchi noodles and Thai hotpot let customers jump straight to what they want.",
            chips: [
              { k: "Before", v: "Long scroll to find a dish" },
              { k: "After", v: "Search and quick categories" },
              { k: "Result", v: "Faster to find a dish" }
            ],
            img: "https://i.ibb.co/zVWNkLfb/Fn-B-Fast-Food-outer.png"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "A menu grid with real food photos",
            text: "Dishes sit in clean cards on a red background with a photo, a short name and a price, so customers can compare and choose quickly.",
            chips: [
              { k: "Before", v: "Text-only menu" },
              { k: "After", v: "Photo cards with prices" },
              { k: "Result", v: "More appetizing, easier to scan" }
            ],
            img: "https://i.ibb.co/qM129twj/Fn-B-Fast-Food-inner.png"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for a fast food website",
        text: "From this project, the process goes from brand feeling to the customer's action, and can be reused for the next food and drink websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Check on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "3", d: "Red, yellow and cream, used on every screen" },
              { k: "Key actions", v: "2", d: "Search for a dish, or order and call a branch" }
            ]
          },
          { type: "image", src: "https://i.ibb.co/wrhfWzgx/Fn-B-Fast-Food-main1.png", alt: "Final result" }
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