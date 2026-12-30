// website travel 4
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-travel-4",
  file: "website-travel-4",
  name: "Ngôi Sao Phương Nam - Hotel Website",
  imgs: [
    "assets/img/website/jPmxcXrT-TRAVEL-TOURISM-holtel-main.webp",
    "assets/img/website/1GdPsQdz-TRAVEL-TOURISM-holtel-main1.webp"
  ],
  price: 0,
  color: "#b8892b",
  dots: ["#b8892b", "#1d1a16"],
  isNew: 1,
  kind: "case",
  brand: "Ngôi Sao Phương Nam",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Travel & Tourism",

  detail: {
    popup: true,
    eyebrow: "CASE 20 · WEB DESIGN · TRAVEL & TOURISM",
    title: "Ngôi Sao Phương Nam",
    lead: "An elegant gold and dark website that makes a hotel feel calm, welcoming and easy to book.",
    desc: "Website design for the hotel Ngôi Sao Phương Nam. A golden star identity, a green garden entrance that sets the mood, a room gallery and a short contact form to book a room, designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" },
      { k: "Tool", v: "Figma" },
      { k: "Platform", v: "Website · Mobile-first" }
    ],
    hero: "assets/img/website/Zz06ZgtR-TRAVEL-TOURISM-holtel-brand.webp",
    duo: {
      src: "assets/duo/index.html",
      outer: "assets/img/website/Nnppg47b-TRAVEL-TOURISM-holtel-outer.webp",
      inner: "assets/img/website/VddLFnL-TRAVEL-TOURISM-holtel-inner.webp",
      portrait: "assets/img/website/VddLFnL-TRAVEL-TOURISM-holtel-inner.webp",
      seated: "assets/img/website/VddLFnL-TRAVEL-TOURISM-holtel-inner.webp",
      standing: "assets/img/website/pvn8stwY-TRAVEL-TOURISM-holtel-system.webp",
      durability: "assets/img/website/Zz06ZgtR-TRAVEL-TOURISM-holtel-brand.webp",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Ngôi Sao Phương Nam thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner khách sạn, thư viện hình ảnh phòng và biểu mẫu liên hệ đặt phòng trong một màn hình.",
        portrait: "Cầm dọc như một cuốn sổ tay khách sạn: bố cục thu gọn như trên tablet, các phòng và hình ảnh cuộn dọc dễ xem.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, ảnh phòng lớn và nút liên hệ đặt phòng ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem hình ảnh phòng và không gian khách sạn ở góc nhìn thoải mái, như đang lật album ảnh.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu vàng và nâu, kiểu chữ có chân và logo ngôi sao nhìn rõ từ xa.",
        durability: "Vàng gold từ logo ngôi sao được dùng nhất quán trên mọi màn hình, từ banner đến thư viện ảnh và nút liên hệ."
      },
      figma:
        "https://www.figma.com/proto/z45wWIbualf7yqZLbQCajF/khachsan_phuongnam?node-id=1-1350&t=6nt1xhtVMZTEoIST-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A1350",
      figmaImg: "assets/img/website/Pz4fLHHS-Open-in-Figma.webp",
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A hotel with a warm, classic feel, and a website that must show it before guests arrive",
        text: "Ngôi Sao Phương Nam is a hotel with a green garden entrance and comfortable rooms. The website had to show the space, build trust and make contacting the hotel quick.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Guests choose a hotel by looking at photos, so the images must feel real and calm" },
              { n: "02", t: "Room types and prices can look the same without a clear gallery" },
              { n: "03", t: "Guests want to see the location and the entrance before they trust a booking" },
              { n: "04", t: "Visitors should be guided to one action: leave their details and book a room" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Analysis",
        title: "Mapping the guest's journey to find where people drop off",
        text: "Looking at the path from landing on the page to contacting the hotel, there are a few points where guests tend to stop.",
        blocks: [
          { type: "callout", text: "Biggest bottleneck: guests must see the hotel, a real room photo and a way to contact the team on the first screens." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",    d: "Search · social media · map",       c: 2, r: 1 },
              { id: "b", t: "First screen",    d: "Entrance photo · logo · contact",   c: 2, r: 2 },
              { id: "c", t: "View the rooms",  d: "Gallery · room types",              c: 1, r: 3 },
              { id: "d", t: "Check the hotel", d: "Location · services · story",       c: 3, r: 3 },
              { id: "e", t: "Contact to book", d: "Name · phone · book now",           c: 2, r: 4, hl: true }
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
        title: "Golden star on a dark base, applied consistently on every screen",
        text: "The identity grows from the golden star logo: gold for quality and welcome, deep dark tones for calm and focus, and soft warm browns that match the hotel's rooms. A classic serif gives headlines an elegant feel, while a clean sans keeps details readable.",
        blocks: [
          { type: "image", src: "assets/img/website/pvn8stwY-TRAVEL-TOURISM-holtel-system.webp", alt: "Color and typography system" },
          {
            type: "chips",
            items: [
              { v: "Gold for quality and welcome" },
              { v: "Dark base for calm and focus" },
              { v: "Warm browns that match the rooms" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "The first screens show the hotel, the rooms and a way to book",
        text: "The layout is built in three steps: a banner with the garden entrance and the golden star, a photo gallery of rooms, and a dark contact section with a short form.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with the garden entrance",
            text: "A real photo of the green entrance and the golden star tell guests what the hotel feels like before they read a word.",
            chips: [
              { k: "Before", v: "Small photos mixed with text" },
              { k: "After", v: "Entrance photo on the first screen" },
              { k: "Result", v: "Trust built right away" }
            ],
            img: "assets/img/website/Zz06ZgtR-TRAVEL-TOURISM-holtel-brand.webp"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "A gallery of rooms and spaces",
            text: "A clean grid of room photos lets guests compare bed types, views and details without leaving the page.",
            chips: [
              { k: "Before", v: "A few photos in a slider" },
              { k: "After", v: "A photo gallery grid" },
              { k: "Result", v: "Easier to compare rooms" }
            ],
            img: "assets/img/website/VddLFnL-TRAVEL-TOURISM-holtel-inner.webp"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "A dark contact section with a short form",
            text: "A large headline, a short message and two simple fields on a dark background make it easy to leave details and book a room right away.",
            chips: [
              { k: "Before", v: "Phone number only" },
              { k: "After", v: "A short contact form" },
              { k: "Result", v: "Faster to start a booking" }
            ],
            img: "assets/img/website/Nnppg47b-TRAVEL-TOURISM-holtel-outer.webp"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for a hotel website",
        text: "The process moves from brand feeling to the guest's action, and can be reused for future hotel and stay websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Test on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "3", d: "Gold, dark and warm brown, used on every screen" },
              { k: "Key actions", v: "2", d: "View the rooms, then contact to book" }
            ]
          },
          { type: "image", src: "assets/img/website/1GdPsQdz-TRAVEL-TOURISM-holtel-main1.webp", alt: "Final result" }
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