// website travel 1
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-travel-1",
  file: "website-travel-1",
  name: "Tourist Transport - Car Rental Website",
  imgs: [
    "assets/img/website/gbPW5PNy-TRAVEL-TOURISM-tourist-transport-main.webp",
    "assets/img/website/qYSJfBh8-TRAVEL-TOURISM-tourist-transport-main1.webp"
  ],
  price: 0,
  color: "#1f8a2b",
  dots: ["#1f8a2b"],
  isNew: 1,
  kind: "case",
  brand: "Tourist Transport",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Travel & Tourism",

  detail: {
    popup: true,
    eyebrow: "CASE 17 · WEB DESIGN · TRAVEL & TOURISM",
    title: "Tourist Transport",
    lead: "A fresh green website that makes renting a tourist vehicle feel safe, clear and easy.",
    desc: "Website design for a tourist transport service offering vehicles from 4 to 45 seats. A green leaf brand identity, a clear vehicle list by seat count and a simple flow to choose a vehicle and book, designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" },
      { k: "Tool", v: "Figma" },
      { k: "Platform", v: "Website · Mobile-first" }
    ],
    hero: "assets/img/website/PsJTZ2zd-TRAVEL-TOURISM-tourist-transport-brand.webp",
    duo: {
      src: "assets/duo/index.html",
      outer: "assets/img/website/WNPnXfH7-TRAVEL-TOURISM-tourist-transport-outer.webp",
      inner: "assets/img/website/21WbST6S-TRAVEL-TOURISM-tourist-transport-inner.webp",
      portrait: "assets/img/website/21WbST6S-TRAVEL-TOURISM-tourist-transport-inner.webp",
      seated: "assets/img/website/21WbST6S-TRAVEL-TOURISM-tourist-transport-inner.webp",
      standing: "assets/img/website/67DrDPGD-TRAVEL-TOURISM-tourist-transport-system.webp",
      durability: "assets/img/website/PsJTZ2zd-TRAVEL-TOURISM-tourist-transport-brand.webp",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website thuê xe du lịch thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner hành trình, danh sách các dòng xe và tiêu chí thuê xe trong một màn hình.",
        portrait: "Cầm dọc như một cuốn sổ tay du lịch: bố cục thu gọn như trên tablet, các dòng xe cuộn dọc dễ đọc.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, các dòng xe theo số chỗ và nút đặt xe ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem hình ảnh xe và hành trình ở góc nhìn thoải mái, như đang chọn xe cùng cả nhóm.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu xanh lá, kiểu chữ và logo chiếc lá nhìn rõ từ xa.",
        durability: "Xanh lá từ logo chiếc lá được dùng nhất quán trên mọi màn hình, từ banner đến thẻ xe và nút đặt xe."
      },
      figma:
        "https://www.figma.com/proto/xPjxfYP3A24lT4xNtFsx3I/dulich_nguyenvanthanh?node-id=3781-794&t=YulRBq3y8BbJilmI-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3781%3A794",
      figmaImg: "assets/img/website/Pz4fLHHS-Open-in-Figma.webp",
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A tourist transport service that must feel safe, and a website that shows it at a glance",
        text: "The service offers vehicles from 4 to 45 seats for tours, families and business trips. The website had to show every vehicle type clearly, build trust and make booking quick.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Many vehicle types with different seat counts can confuse customers" },
              { n: "02", t: "Customers need to trust the safety and quality of the service" },
              { n: "03", t: "Prices and availability must be easy to compare" },
              { n: "04", t: "Visitors should be guided to one action: choose a vehicle and book" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Analysis",
        title: "Mapping the customer's journey to find where people drop off",
        text: "Looking at the path from landing on the page to booking a vehicle, there are a few points where customers tend to stop.",
        blocks: [
          { type: "callout", text: "Biggest bottleneck: customers must see the brand, the vehicle types and a clear way to book on the first screens." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",       d: "Search · social media · map",       c: 2, r: 1 },
              { id: "b", t: "First screen",       d: "Logo · journey photo · hotline",    c: 2, r: 2 },
              { id: "c", t: "Choose a vehicle",   d: "4 to 45 seats · photos",            c: 1, r: 3 },
              { id: "d", t: "Check the criteria", d: "Safety · price · service",          c: 3, r: 3 },
              { id: "e", t: "Book or call",       d: "Book button · hotline",             c: 2, r: 4, hl: true }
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
        title: "Fresh green with a leaf, applied consistently on every screen",
        text: "The identity grows from the leaf logo: green for safety and nature, white space to keep vehicle photos in focus, and a single type system so seat counts and prices stay readable.",
        blocks: [
          { type: "image", src: "assets/img/website/67DrDPGD-TRAVEL-TOURISM-tourist-transport-system.webp", alt: "Color and typography system" },
          {
            type: "chips",
            items: [
              { v: "Green for safety and nature" },
              { v: "White base so vehicle photos stand out" },
              { v: "Clear type for seat counts and prices" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "The first screens show the journey, the vehicles and a way to book",
        text: "The layout is built in three steps: a banner with a real journey photo, a vehicle grid by seat count, and a gallery of memorable moments that builds trust.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with a real journey photo",
            text: "A tour bus on a scenic road and the leaf logo tell visitors what the service is about before they read a word.",
            chips: [
              { k: "Before", v: "Plain vehicle photos" },
              { k: "After", v: "Journey photo on the first screen" },
              { k: "Result", v: "Trust built right away" }
            ],
            img: "assets/img/website/PsJTZ2zd-TRAVEL-TOURISM-tourist-transport-brand.webp"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "A vehicle grid by seat count",
            text: "Round vehicle photos with the seat count and the number of vehicles let customers jump straight to the size they need.",
            chips: [
              { k: "Before", v: "A long list of vehicles" },
              { k: "After", v: "Cards grouped by seat count" },
              { k: "Result", v: "Faster to choose a vehicle" }
            ],
            img: "assets/img/website/WNPnXfH7-TRAVEL-TOURISM-tourist-transport-outer.webp"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "A gallery of memorable moments",
            text: "A photo section of real trips and the service criteria sit below the vehicles, so customers feel confident before they book.",
            chips: [
              { k: "Before", v: "Text-only service info" },
              { k: "After", v: "Photo gallery and clear criteria" },
              { k: "Result", v: "More trustworthy, easier to scan" }
            ],
            img: "assets/img/website/21WbST6S-TRAVEL-TOURISM-tourist-transport-inner.webp"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for a travel service website",
        text: "The process moves from brand feeling to the customer's action, and can be reused for future travel and transport websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Test on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "3", d: "Green, white and neutral gray, used on every screen" },
              { k: "Key actions", v: "2", d: "Choose a vehicle, or book and call the hotline" }
            ]
          },
          { type: "image", src: "assets/img/website/qYSJfBh8-TRAVEL-TOURISM-tourist-transport-main1.webp", alt: "Final result" }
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