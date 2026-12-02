// website beauty 2
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-beauty-2",
  file: "website-beauty-2",
  name: "EDRIC - Men's Hair Studio Website",
  imgs: [
    "https://i.ibb.co/wFGk6cY7/BEAUTY-WELLNESS-Hair-salon-main.png",
    "https://i.ibb.co/qMyTJbrD/BEAUTY-WELLNESS-Hair-salon-main1.png"
  ],
  price: 0,
  color: "#b59a62",
  dots: ["#b59a62"],
  isNew: 1,
  kind: "case",
  brand: "EDRIC",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Beauty & Wellness",

  detail: {
    popup: true,
    eyebrow: "CASE 12 · WEB DESIGN · BEAUTY & WELLNESS",
    title: "EDRIC",
    lead: "A sharp, minimal website that shows the style of a men's hair studio and makes booking a cut feel effortless.",
    desc: "Website design for EDRIC Men's Hair Studio: black, grey and gold brand identity, hairstyle gallery and a simple booking flow, designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" },
    ],
    hero: "https://i.ibb.co/Z1YGhzBS/BEAUTY-WELLNESS-Hair-salon-brand.png",
    duo: {
      src: "assets/duo/index.html",
      outer: "https://i.ibb.co/fGM2PxW9/BEAUTY-WELLNESS-Hair-salon-outer.png",
      inner: "https://i.ibb.co/5g2JkRtV/BEAUTY-WELLNESS-Hair-salon-inner.png",
      portrait: "https://i.ibb.co/5g2JkRtV/BEAUTY-WELLNESS-Hair-salon-inner.png",
      seated: "https://i.ibb.co/5g2JkRtV/BEAUTY-WELLNESS-Hair-salon-inner.png",
      standing: "https://i.ibb.co/hFvFBpw7/BEAUTY-WELLNESS-Hair-salon-system.png",
      durability: "https://i.ibb.co/Z1YGhzBS/BEAUTY-WELLNESS-Hair-salon-brand.png",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website EDRIC thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: không gian salon, bộ sưu tập kiểu tóc và nút đặt lịch trong một màn hình.",
        portrait: "Cầm dọc như một cuốn lookbook: bố cục thu gọn như trên tablet, các kiểu tóc nam cuộn dọc dễ xem.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, hình ảnh salon lớn, nút đặt lịch ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem các kiểu tóc ở góc nhìn thoải mái, như đang lật lookbook ngay tại salon.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu xám, vàng và kiểu chữ nhìn rõ từ xa.",
        durability: "Đen, xám và điểm nhấn vàng được dùng nhất quán trên mọi màn hình, từ logo EDRIC đến banner và bộ sưu tập kiểu tóc."
      },
      figma:
        "https://www.figma.com/proto/TODO",
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A men's hair studio with a strong style, and a website that must show it at a glance",
        text: "EDRIC is a men's hair studio. The website had to show the space and the haircut styles, build trust with new customers and make booking quick.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "A stylish, modern feel must come through without a long description" },
              { n: "02", t: "Customers want to see real haircut results before choosing" },
              { n: "03", t: "A new salon needs to look professional and trustworthy fast" },
              { n: "04", t: "Visitors should be guided to one action: book a haircut" }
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
          { type: "callout", text: "Biggest bottleneck: customers must see the salon style, real haircut examples and how to book on the first screen." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",     d: "Search · social media · map",      c: 2, r: 1 },
              { id: "b", t: "First screen",     d: "Salon photo · logo · booking",     c: 2, r: 2 },
              { id: "c", t: "Look at styles",   d: "Haircut gallery · photos",         c: 1, r: 3 },
              { id: "d", t: "Check the salon",  d: "Space · address · hours",          c: 3, r: 3 },
              { id: "e", t: "Book or message",  d: "Booking button · Zalo",            c: 2, r: 4, hl: true }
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
        title: "Black, grey and a touch of gold, used the same way on every screen",
        text: "The identity grows from the EDRIC logo: thin, confident black type, a neutral grey palette for a clean look and a gold accent for a premium feel. One simple type system keeps headings and service text readable.",
        blocks: [
          { type: "image", src: "https://i.ibb.co/hFvFBpw7/BEAUTY-WELLNESS-Hair-salon-system.png", alt: "Color and typography system" },
          {
            type: "chips",
            items: [
              { v: "Black and grey for a clean, modern mood" },
              { v: "Gold accent for a premium feel" },
              { v: "Thin, wide-spaced logo type with simple body text" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "Make the first screen show the salon, the styles and the next step",
        text: "The layout is built in three steps: a banner with the salon space, a gallery of haircut styles, and a clear booking area with quick contact buttons.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with the salon space",
            text: "A large photo of the salon interior with the logo and a booking button tells customers what the place is like before they read a word.",
            chips: [
              { k: "Before", v: "Salon photos buried in the page" },
              { k: "After", v: "Salon photo on the first screen" },
              { k: "Result", v: "The style is clear right away" }
            ],
            img: "https://i.ibb.co/qMyTJbrD/BEAUTY-WELLNESS-Hair-salon-main1.png"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "A gallery of haircut styles",
            text: "Real photos of finished haircuts sit in a clean grid with short names, so customers can pick a style without reading long text.",
            chips: [
              { k: "Before", v: "Text-only service list" },
              { k: "After", v: "Photo grid with short names" },
              { k: "Result", v: "Easier to choose a style" }
            ],
            img: "https://i.ibb.co/5g2JkRtV/BEAUTY-WELLNESS-Hair-salon-inner.png"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "Quick contact buttons that build trust",
            text: "Floating Facebook, Instagram and Zalo buttons sit beside a real photo of the storefront, so customers can reach the salon fast and know the place is real.",
            chips: [
              { k: "Before", v: "Contact info only in the footer" },
              { k: "After", v: "Floating buttons on every screen" },
              { k: "Result", v: "Easier to reach and book" }
            ],
            img: "https://i.ibb.co/fGM2PxW9/BEAUTY-WELLNESS-Hair-salon-outer.png"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for a salon website",
        text: "From this project, the process goes from brand feeling to the customer's action, and can be reused for the next beauty and wellness websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Check on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "3", d: "Black, grey and gold, used on every screen" },
              { k: "Key actions", v: "2", d: "Look at styles, or book a haircut" }
            ]
          },
          { type: "image", src: "https://i.ibb.co/qMyTJbrD/BEAUTY-WELLNESS-Hair-salon-main1.png", alt: "Final result" }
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