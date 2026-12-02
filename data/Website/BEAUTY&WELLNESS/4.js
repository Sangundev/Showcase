// website beauty 4
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-beauty-4",
  file: "website-beauty-4",
  name: "Angel Beauty Room - Beauty Salon Website",
  imgs: [
    "https://i.ibb.co/k6gHwDsV/BEAUTY-WELLNESS-Beauty-main.png",
    "https://i.ibb.co/N6KScKYr/BEAUTY-WELLNESS-Beauty-main1.png"
  ],
  price: 0,
  color: "#e0197d",
  dots: ["#e0197d"],
  isNew: 1,
  kind: "case",
  brand: "Angel Beauty Room",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Beauty & Wellness",

  detail: {
    popup: true,
    eyebrow: "CASE 14 · WEB DESIGN · BEAUTY & WELLNESS",
    title: "Angel Beauty Room",
    lead: "A delicate, modern website that shows nail and beauty work with care and makes booking feel simple.",
    desc: "Website design for Angel Beauty Room: black, white and pink brand identity, service menu and gallery, and a clear path to explore or call, designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" },
    ],
    hero: "https://i.ibb.co/Rp3mmxyV/BEAUTY-WELLNESS-Beauty-brand.png",
    duo: {
      src: "assets/duo/index.html",
      outer: "https://i.ibb.co/KpgMFq8t/BEAUTY-WELLNESS-Beauty-outer.png",
      inner: "https://i.ibb.co/pvBFvnDs/BEAUTY-WELLNESS-Beauty-inner.png",
      portrait: "https://i.ibb.co/pvBFvnDs/BEAUTY-WELLNESS-Beauty-inner.png",
      seated: "https://i.ibb.co/pvBFvnDs/BEAUTY-WELLNESS-Beauty-inner.png",
      standing: "https://i.ibb.co/RpfG5s8j/BEAUTY-WELLNESS-Beauty-system.png",
      durability: "https://i.ibb.co/Rp3mmxyV/BEAUTY-WELLNESS-Beauty-brand.png",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Angel Beauty Room thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: lời giới thiệu, bảng dịch vụ và bộ sưu tập mẫu trong một màn hình.",
        portrait: "Cầm dọc như một cuốn menu dịch vụ: bố cục thu gọn như trên tablet, bảng giá và mẫu nail cuộn dọc dễ đọc.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, tiêu đề lớn, nút khám phá và gọi điện ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem menu dịch vụ và mẫu nail ở góc nhìn thoải mái, như đang cầm menu ngay tại tiệm.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu xám, hồng và kiểu chữ nhìn rõ từ xa.",
        durability: "Đen, trắng và điểm nhấn hồng được dùng nhất quán trên mọi màn hình, từ logo Angel đến nút khám phá và gọi điện."
      },
      figma:
        "https://www.figma.com/proto/TODO",
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A cozy beauty room with a refined look, and a website that must show it clearly",
        text: "Angel Beauty Room offers nail and beauty care in a small, stylish space. The website had to introduce the place, show the services and make contacting the salon quick.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "A small, cozy space must still look professional and trustworthy" },
              { n: "02", t: "Nail designs are small details, so photos must be large and clear" },
              { n: "03", t: "A service menu with many prices can make the page crowded" },
              { n: "04", t: "Visitors should be guided to one action: explore or call to book" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Analysis",
        title: "From the customer's journey, find where people may leave",
        text: "Looking at the path from landing on the page to booking, there are a few points where customers tend to stop.",
        blocks: [
          { type: "callout", text: "Biggest bottleneck: customers must see who the salon is, where it is and how to contact it on the first screen." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",     d: "Search · social media · map",     c: 2, r: 1 },
              { id: "b", t: "First screen",     d: "Intro · address · hotline",       c: 2, r: 2 },
              { id: "c", t: "Look at services", d: "Menu · prices",                   c: 1, r: 3 },
              { id: "d", t: "See the work",     d: "Nail gallery · space photos",     c: 3, r: 3 },
              { id: "e", t: "Call or book",     d: "Explore button · hotline",        c: 2, r: 4, hl: true }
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
        title: "Black, white and a touch of pink, used the same way on every screen",
        text: "The identity grows from the handwritten Angel logo: a soft, personal feeling, a clean black and white base, and a bright pink accent for buttons and key actions. One simple type system keeps headings and service text readable.",
        blocks: [
          { type: "image", src: "https://i.ibb.co/RpfG5s8j/BEAUTY-WELLNESS-Beauty-system.png", alt: "Color and typography system" },
          {
            type: "chips",
            items: [
              { v: "Black and white for a clean, modern mood" },
              { v: "Pink accent for buttons and calls to action" },
              { v: "Handwritten logo for personality, simple text for services" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "Make the first screen show the salon, the services and the next step",
        text: "The layout is built in three steps: a clear intro with address and buttons, a dark service menu that is easy to scan, and real photos that show the work.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "An intro with the address and two clear buttons",
            text: "A short welcome with the salon address, a pink explore button and an outlined hotline button tells visitors where to go and what to do next.",
            chips: [
              { k: "Before", v: "Contact info only in the footer" },
              { k: "After", v: "Address and buttons on the first screen" },
              { k: "Result", v: "Easier to find and contact" }
            ],
            img: "https://i.ibb.co/KpgMFq8t/BEAUTY-WELLNESS-Beauty-outer.png"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "A dark service menu that is easy to scan",
            text: "Services and prices sit in two clean columns on a dark background with small photos, so customers can compare options without reading long text.",
            chips: [
              { k: "Before", v: "A long block of text and prices" },
              { k: "After", v: "Two-column menu with photos" },
              { k: "Result", v: "Easier to scan and choose" }
            ],
            img: "https://i.ibb.co/pvBFvnDs/BEAUTY-WELLNESS-Beauty-inner.png"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "Real work photos that build trust",
            text: "A close photo of finished nail art shows real skill and detail, which helps new customers feel safe before they book.",
            chips: [
              { k: "Before", v: "Generic stock images" },
              { k: "After", v: "Real photos of the work" },
              { k: "Result", v: "More trust for new customers" }
            ],
            img: "https://i.ibb.co/Rp3mmxyV/BEAUTY-WELLNESS-Beauty-brand.png"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for a beauty salon website",
        text: "From this project, the process goes from brand feeling to the customer's action, and can be reused for the next beauty and wellness websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Check on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "3", d: "Black, white and pink, used on every screen" },
              { k: "Key actions", v: "2", d: "Explore the services, or call the hotline" }
            ]
          },
          { type: "image", src: "https://i.ibb.co/N6KScKYr/BEAUTY-WELLNESS-Beauty-main1.png", alt: "Final result" }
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