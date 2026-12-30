// website travel 3
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-travel-3",
  file: "website-travel-3",
  name: "Phước Lợi Lộc - Cable Car Ticket Website",
  imgs: [
    "assets/img/website/zTSmjgsZ-TRAVEL-TOURISM-Cable-Car-main.webp",
    "assets/img/website/TBB0gB8R-TRAVEL-TOURISM-Cable-Car-main1.webp"
  ],
  price: 0,
  color: "#2f80d9",
  dots: ["#2f80d9", "#f26522"],
  isNew: 1,
  kind: "case",
  brand: "Phước Lợi Lộc",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Travel & Tourism",

  detail: {
    popup: true,
    eyebrow: "CASE 19 · WEB DESIGN · TRAVEL & TOURISM",
    title: "Phước Lợi Lộc",
    lead: "A sky-blue website that makes booking cable car tickets and tourist cars feel quick, clear and fun.",
    desc: "Website design for Phước Lợi Lộc, a service selling cable car tickets and tourist car rental. A blue and orange brand identity, destination photos that inspire, and a short booking form that lets visitors order tickets online in a few taps, designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" },
      { k: "Tool", v: "Figma" },
      { k: "Platform", v: "Website · Mobile-first" }
    ],
    hero: "assets/img/website/1twtwqxd-TRAVEL-TOURISM-Cable-Car-brand.webp",
    duo: {
      src: "assets/duo/index.html",
      outer: "assets/img/website/V0Q1xC1X-TRAVEL-TOURISM-Cable-Car-outer.webp",
      inner: "assets/img/website/8L7Rx7Q8-TRAVEL-TOURISM-Cable-Car-inner.webp",
      portrait: "assets/img/website/8L7Rx7Q8-TRAVEL-TOURISM-Cable-Car-inner.webp",
      seated: "assets/img/website/8L7Rx7Q8-TRAVEL-TOURISM-Cable-Car-inner.webp",
      standing: "assets/img/website/VYMX3G4Q-TRAVEL-TOURISM-Cable-Car-system.webp",
      durability: "assets/img/website/1twtwqxd-TRAVEL-TOURISM-Cable-Car-brand.webp",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Phước Lợi Lộc thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner cáp treo, các điểm đến nổi bật và dịch vụ thuê xe du lịch trong một màn hình.",
        portrait: "Cầm dọc như một tấm vé du lịch: bố cục thu gọn như trên tablet, các điểm đến cuộn dọc dễ xem.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, biểu mẫu đặt vé gọn và nút Đặt Vé ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem hình ảnh điểm đến ở góc nhìn thoải mái, như đang cùng gia đình chọn chuyến đi.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu xanh và cam, kiểu chữ và logo cáp treo nhìn rõ từ xa.",
        durability: "Xanh da trời và cam từ logo Phước Lợi Lộc được dùng nhất quán trên mọi màn hình, từ banner đến biểu mẫu và nút đặt vé."
      },
      figma:
        "https://www.figma.com/proto/GMooMtCyciE4WBNIZ9GSNu/dulich_vophuocloi?node-id=2661-2633&t=Ii9wLcFMZYRGiMmq-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2661%3A2633",
      figmaImg: "assets/img/website/Pz4fLHHS-Open-in-Figma.webp",
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A cable car ticket service that wants to sell online, and a website that must make it effortless",
        text: "Phước Lợi Lộc sells cable car tickets and tourist car rental. The website had to inspire visitors with real destinations and let them order a ticket without calling first.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Customers often call or message to buy tickets, which is slow" },
              { n: "02", t: "The cable car experience needs strong photos to feel worth the trip" },
              { n: "03", t: "Two services, tickets and car rental, must not be confused with each other" },
              { n: "04", t: "Visitors should be guided to one action: fill in a short form and book" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Analysis",
        title: "Mapping the customer's journey to find where people drop off",
        text: "Looking at the path from landing on the page to ordering a ticket, there are a few points where customers tend to stop.",
        blocks: [
          { type: "callout", text: "Biggest bottleneck: customers must see the destination, the services and a short booking form without hunting for them." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",   d: "Search · social media · map",        c: 2, r: 1 },
              { id: "b", t: "First screen",   d: "Cable car photo · logo · booking",   c: 2, r: 2 },
              { id: "c", t: "Explore places", d: "Destinations · photos",              c: 1, r: 3 },
              { id: "d", t: "Check services", d: "Tickets · car rental",               c: 3, r: 3 },
              { id: "e", t: "Fill in the form", d: "Phone · name · service · Book",    c: 2, r: 4, hl: true }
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
        title: "Sky blue with a bright orange, applied consistently on every screen",
        text: "The identity grows from the cable car logo: blue for sky and mountains, orange for the call to action and warmth, and a clean white base that keeps destination photos in focus. A single type system keeps service names and buttons easy to read.",
        blocks: [
          { type: "image", src: "assets/img/website/VYMX3G4Q-TRAVEL-TOURISM-Cable-Car-system.webp", alt: "Color and typography system" },
          {
            type: "chips",
            items: [
              { v: "Blue for sky, trust and calm" },
              { v: "Orange for buttons and highlights" },
              { v: "White base so destination photos stand out" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "The first screens show the destination, the services and a short booking form",
        text: "The layout is built in three steps: a banner with a real cable car photo, a short form with one orange button, and a clear service section for car rental.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with a real cable car photo",
            text: "Cabins in the sky, bright flowers and the logo tell visitors what the experience feels like before they read a word.",
            chips: [
              { k: "Before", v: "Small photos mixed with text" },
              { k: "After", v: "Cable car photo on the first screen" },
              { k: "Result", v: "Desire built right away" }
            ],
            img: "assets/img/website/1twtwqxd-TRAVEL-TOURISM-Cable-Car-brand.webp"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "A short booking form",
            text: "Three fields (phone, name and service) and one orange Book button let visitors order a ticket in a few taps.",
            chips: [
              { k: "Before", v: "Call or message to order" },
              { k: "After", v: "A three-field form" },
              { k: "Result", v: "Faster to book a ticket" }
            ],
            img: "assets/img/website/V0Q1xC1X-TRAVEL-TOURISM-Cable-Car-outer.webp"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "A clear service section with car rental",
            text: "Tourist cars appear as clean photo cards in a separate block, so customers can compare vehicles without mixing them up with tickets.",
            chips: [
              { k: "Before", v: "Tickets and cars on one list" },
              { k: "After", v: "Separate sections with photo cards" },
              { k: "Result", v: "Less confusion, easier to scan" }
            ],
            img: "assets/img/website/8L7Rx7Q8-TRAVEL-TOURISM-Cable-Car-inner.webp"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for a ticket booking website",
        text: "The process moves from brand feeling to the customer's action, and can be reused for future travel and ticketing websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Test on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "3", d: "Blue, orange and white, used on every screen" },
              { k: "Key actions", v: "2", d: "Book a ticket, or order a tourist car" }
            ]
          },
          { type: "image", src: "assets/img/website/TBB0gB8R-TRAVEL-TOURISM-Cable-Car-main1.webp", alt: "Final result" }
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