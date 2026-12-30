// website travel 2
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-travel-2",
  file: "website-travel-2",
  name: "Nụ Cười Việt - Travel Website",
  imgs: [
    "assets/img/website/prytNhK1-TRAVEL-TOURISM-Travel-main.webp",
    "assets/img/website/tMxJNgK3-TRAVEL-TOURISM-Travel-main1.webp"
  ],
  price: 0,
  color: "#2f6fd6",
  dots: ["#2f6fd6", "#e0412f"],
  isNew: 1,
  kind: "case",
  brand: "Nụ Cười Việt",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Travel & Tourism",

  detail: {
    popup: true,
    eyebrow: "CASE 18 · WEB DESIGN · TRAVEL & TOURISM",
    title: "Nụ Cười Việt",
    lead: "A bright, friendly website that turns tours, car rental and flight tickets into one easy journey.",
    desc: "Website design for Nụ Cười Việt Tourism & Transport. A blue and red brand identity, destination cards that inspire, and one clear flow to pick a tour, rent a car or book a ticket, designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" },
      { k: "Tool", v: "Figma" },
      { k: "Platform", v: "Website · Mobile-first" }
    ],
    hero: "assets/img/website/SDWRJNhk-TRAVEL-TOURISM-Travel-brand.webp",
    duo: {
      src: "assets/duo/index.html",
      outer: "assets/img/website/GzFxpZ3-TRAVEL-TOURISM-Travel-outer.webp",
      inner: "assets/img/website/218scHSQ-TRAVEL-TOURISM-Travel-inner.webp",
      portrait: "assets/img/website/218scHSQ-TRAVEL-TOURISM-Travel-inner.webp",
      seated: "assets/img/website/218scHSQ-TRAVEL-TOURISM-Travel-inner.webp",
      standing: "assets/img/website/Z1RBW6gD-TRAVEL-TOURISM-Travel-system.webp",
      durability: "assets/img/website/SDWRJNhk-TRAVEL-TOURISM-Travel-brand.webp",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Nụ Cười Việt thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner điểm đến, các tour nổi bật và dịch vụ thuê xe, vé máy bay trong một màn hình.",
        portrait: "Cầm dọc như một cuốn sổ tay du lịch: bố cục thu gọn như trên tablet, các điểm đến cuộn dọc dễ xem.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, thẻ điểm đến lớn và nút đặt tour ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem hình ảnh điểm đến ở góc nhìn thoải mái, như đang cùng gia đình chọn chuyến đi.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu xanh và đỏ, kiểu chữ và logo nhìn rõ từ xa.",
        durability: "Xanh dương và đỏ từ logo Nụ Cười Việt được dùng nhất quán trên mọi màn hình, từ banner đến thẻ tour và nút đặt chỗ."
      },
      figma:
        "https://www.figma.com/proto/FkmKpycJMqx5SSR2i43pLG/dulich_nucuoiviet?node-id=5-6401&t=cMl81MzvNzmyYuPW-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=5%3A6401",
      figmaImg: "assets/img/website/Pz4fLHHS-Open-in-Figma.webp",
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A travel brand built on smiles, and a website that must feel as warm as the service",
        text: "Nụ Cười Việt offers tours, car rental and flight tickets. The website had to inspire people to travel, explain three services clearly and make booking feel simple.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Three services in one brand can make the site feel crowded" },
              { n: "02", t: "Customers need to feel inspired by real destinations, not only read lists" },
              { n: "03", t: "Trust matters: people want to know who they are traveling with" },
              { n: "04", t: "Visitors should be guided to one action: choose a trip and contact the team" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Analysis",
        title: "Mapping the customer's journey to find where people drop off",
        text: "Looking at the path from landing on the page to booking a trip, there are a few points where customers tend to stop.",
        blocks: [
          { type: "callout", text: "Biggest bottleneck: customers must see the brand, a beautiful destination and the three services on the first screens." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",    d: "Search · social media · ads",         c: 2, r: 1 },
              { id: "b", t: "First screen",    d: "Logo · destination photo · services", c: 2, r: 2 },
              { id: "c", t: "Explore tours",   d: "Destinations · prices · photos",      c: 1, r: 3 },
              { id: "d", t: "Learn about us",  d: "Story · team · promise",              c: 3, r: 3 },
              { id: "e", t: "Book or contact", d: "Book button · hotline",               c: 2, r: 4, hl: true }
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
        title: "Friendly blue with a warm red, applied consistently on every screen",
        text: "The identity grows from the Nụ Cười Việt logo: blue for trust and open skies, red for warmth and the smile, and a clean white base that keeps destination photos in focus. A single type system keeps tour names and prices easy to read.",
        blocks: [
          { type: "image", src: "assets/img/website/Z1RBW6gD-TRAVEL-TOURISM-Travel-system.webp", alt: "Color and typography system" },
          {
            type: "chips",
            items: [
              { v: "Blue for trust and open skies" },
              { v: "Red for warmth and highlights" },
              { v: "White base so destination photos stand out" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "The first screens show the brand, the destinations and a way to book",
        text: "The layout is built in three steps: a banner with a real destination, a grid of tours and services, and an about section that builds trust.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with a real destination",
            text: "A large landscape photo, the logo and a short promise tell visitors what the brand offers before they read a word.",
            chips: [
              { k: "Before", v: "Small photos mixed with text" },
              { k: "After", v: "Destination photo on the first screen" },
              { k: "Result", v: "Wanderlust built right away" }
            ],
            img: "assets/img/website/SDWRJNhk-TRAVEL-TOURISM-Travel-brand.webp"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "A grid of tours and services",
            text: "Destination cards with a photo, a short name and a price sit next to clear blocks for car rental and flight tickets, so customers can jump straight to what they need.",
            chips: [
              { k: "Before", v: "One long list of offers" },
              { k: "After", v: "Cards grouped by service" },
              { k: "Result", v: "Faster to choose a trip" }
            ],
            img: "assets/img/website/GzFxpZ3-TRAVEL-TOURISM-Travel-outer.webp"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "An about section that builds trust",
            text: "A short story about the brand and its promise, written in a warm voice, helps customers feel confident before they book.",
            chips: [
              { k: "Before", v: "Company info as plain text" },
              { k: "After", v: "A friendly about section" },
              { k: "Result", v: "More trustworthy, easier to read" }
            ],
            img: "assets/img/website/218scHSQ-TRAVEL-TOURISM-Travel-inner.webp"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for a travel brand website",
        text: "The process moves from brand feeling to the customer's action, and can be reused for future travel and tourism websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Test on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "3", d: "Blue, red and white, used on every screen" },
              { k: "Key actions", v: "2", d: "Choose a tour or service, then book or call" }
            ]
          },
          { type: "image", src: "assets/img/website/tMxJNgK3-TRAVEL-TOURISM-Travel-main1.webp", alt: "Final result" }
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