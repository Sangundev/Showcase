// website travel 5
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-travel-5",
  file: "website-travel-5",
  name: "Canary Logistics - Transportation Website",
  imgs: [
    "assets/img/website/nsRpFtJj-TRAVEL-TOURISM-Transportation-main.webp",
    "assets/img/website/ymNBJ9pY-TRAVEL-TOURISM-Transportation-main1.webp"
  ],
  price: 0,
  color: "#1f3a93",
  dots: ["#1f3a93", "#f28c1c"],
  isNew: 1,
  kind: "case",
  brand: "Canary Logistics",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Travel & Tourism",

  detail: {
    popup: true,
    eyebrow: "CASE 23 · WEB DESIGN · TRANSPORTATION & LOGISTICS",
    title: "Canary Logistics",
    lead: "A clear, confident website that makes a logistics company feel trustworthy, organized and easy to contact.",
    desc: "Website design for Canary Logistics (Hoàng Yến Logistics). A navy and orange brand identity taken from the canary logo, strong port and container photography, a clear services and history section, and a simple way to get in touch, designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" },
      { k: "Tool", v: "Figma" },
      { k: "Platform", v: "Website · Mobile-first" }
    ],
    hero: "assets/img/website/jnGpg5k-TRAVEL-TOURISM-Transportation-brand.webp",
    duo: {
      src: "assets/duo/index.html",
      outer: "assets/img/website/F40FRfvb-TRAVEL-TOURISM-Transportation-outer.webp",
      inner: "assets/img/website/PsTHX17R-TRAVEL-TOURISM-Transportation-inner.webp",
      portrait: "assets/img/website/PsTHX17R-TRAVEL-TOURISM-Transportation-inner.webp",
      seated: "assets/img/website/PsTHX17R-TRAVEL-TOURISM-Transportation-inner.webp",
      standing: "assets/img/website/BHcjvSNy-TRAVEL-TOURISM-Transportation-system.webp",
      durability: "assets/img/website/jnGpg5k-TRAVEL-TOURISM-Transportation-brand.webp",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Canary Logistics thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner cảng biển, dịch vụ vận tải và lịch sử hình thành trong một màn hình.",
        portrait: "Cầm dọc như một hồ sơ năng lực: bố cục thu gọn như trên tablet, các dịch vụ và thành tựu cuộn dọc dễ đọc.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, giới thiệu ngắn gọn và nút liên hệ ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem hình ảnh cảng và container ở góc nhìn thoải mái, như đang xem một bản hồ sơ công ty.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu xanh navy và cam, kiểu chữ và logo chim hoàng yến nhìn rõ từ xa.",
        durability: "Xanh navy và cam từ logo Canary được dùng nhất quán trên mọi màn hình, từ banner đến thẻ dịch vụ và nút liên hệ."
      },
      figma:
        "https://www.figma.com/proto/6RahjJEMWyO8RRkHZ43jA5/vantai_hoangyen?node-id=1514-1634&t=3qjdBMU6To2TYjGZ-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1514%3A1634",
      figmaImg: "assets/img/website/Pz4fLHHS-Open-in-Figma.webp",
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A logistics company that works on trust and reliability, and a website that must show it",
        text: "Hoàng Yến Logistics Co., Ltd. works in river, road and port logistics, including customs clearance. The website had to explain complex services simply and build trust with business customers.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Logistics services are technical and hard to explain in a few words" },
              { n: "02", t: "Business customers look for trust, history and proof before they call" },
              { n: "03", t: "Port and container photos can feel cold without a clear brand voice" },
              { n: "04", t: "Visitors should be guided to one action: understand the services, then contact the team" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Analysis",
        title: "Mapping the customer's journey to find where people drop off",
        text: "Looking at the path from landing on the page to contacting the company, there are a few points where business customers tend to stop.",
        blocks: [
          { type: "callout", text: "Biggest bottleneck: customers must see who the company is, what it does and why it can be trusted within the first screens." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",        d: "Search · referral · email",       c: 2, r: 1 },
              { id: "b", t: "First screen",        d: "Logo · port photo · promise",     c: 2, r: 2 },
              { id: "c", t: "Understand services", d: "River · road · customs",          c: 1, r: 3 },
              { id: "d", t: "Check credibility",   d: "History · achievements",          c: 3, r: 3 },
              { id: "e", t: "Contact the team",    d: "Phone · email · request a quote", c: 2, r: 4, hl: true }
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
        title: "Navy blue with a warm orange, applied consistently on every screen",
        text: "The identity grows from the canary logo: deep navy for stability and trust, warm orange for energy and movement, and a clean white base that keeps port photos and content clear. A single structured type system keeps service names and numbers easy to read.",
        blocks: [
          { type: "image", src: "assets/img/website/BHcjvSNy-TRAVEL-TOURISM-Transportation-system.webp", alt: "Color and typography system" },
          {
            type: "chips",
            items: [
              { v: "Navy for stability and trust" },
              { v: "Orange for energy and highlights" },
              { v: "White base for clear, easy reading" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "The first screens show the company, the services and the proof",
        text: "The layout is built in three steps: a banner with a real port photo and the brand promise, a clear about section, and services with a timeline of history and achievements.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with a real port photo",
            text: "A large photo of cranes and containers with the canary logo tells visitors what the company does before they read a word.",
            chips: [
              { k: "Before", v: "Generic stock photos" },
              { k: "After", v: "Real port photo on the first screen" },
              { k: "Result", v: "Trust built right away" }
            ],
            img: "assets/img/website/jnGpg5k-TRAVEL-TOURISM-Transportation-brand.webp"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "An about section with a clear promise",
            text: "A short introduction in a circular frame, with the promise of trust, quality and efficiency, explains who the company is in a few lines.",
            chips: [
              { k: "Before", v: "Long company introduction" },
              { k: "After", v: "Short text with a clear promise" },
              { k: "Result", v: "Easier to understand quickly" }
            ],
            img: "assets/img/website/F40FRfvb-TRAVEL-TOURISM-Transportation-outer.webp"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "Services, history and achievements",
            text: "Service cards and a simple timeline of the company's history and achievements give business customers the proof they look for.",
            chips: [
              { k: "Before", v: "Text-heavy pages" },
              { k: "After", v: "Cards and a timeline" },
              { k: "Result", v: "More credible, easier to scan" }
            ],
            img: "assets/img/website/PsTHX17R-TRAVEL-TOURISM-Transportation-inner.webp"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for a logistics company website",
        text: "The process moves from brand feeling to the customer's action, and can be reused for future business and transport websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Test on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "3", d: "Navy, orange and white, used on every screen" },
              { k: "Key actions", v: "2", d: "Understand the services, then contact the team" }
            ]
          },
          { type: "image", src: "assets/img/website/ymNBJ9pY-TRAVEL-TOURISM-Transportation-main1.webp", alt: "Final result" }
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