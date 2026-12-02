// website mechanical 1
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-mechanical-1",
  file: "website-mechanical-1",
  name: "Đức Long - Mechanical Assembly Website",
  imgs: [
    "https://i.ibb.co/hxcYtg7X/MECHANICAL-Mechanical-Assembly-main.png",
    "https://i.ibb.co/s91j2FhR/MECHANICAL-Mechanical-Assembly-main1.png"
  ],
  price: 0,
  color: "#1d5fd1",
  dots: ["#1d5fd1", "#d62828"],
  isNew: 1,
  kind: "case",
  brand: "Đức Long",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Mechanical Assembly",

  detail: {
    popup: true,
    eyebrow: "CASE 33 · WEB DESIGN · MECHANICAL ASSEMBLY",
    title: "Đức Long",
    lead: "A strong blue and red website that shows precise mechanical work, real products and a team customers can rely on.",
    desc: "Website design for Đức Long, a mechanical machining and assembly company: a blue and red identity taken from the gear logo, large photos of machining and metal parts, clear product cards, a section of strengths such as on-time delivery and 24/7 support, and a simple way to contact the company, designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" },
    ],
    hero: "https://i.ibb.co/Jjw6dVZ1/MECHANICAL-Mechanical-Assembly-brand.png",
    duo: {
      src: "assets/duo/index.html",
      outer: "https://i.ibb.co/QFcM3hVC/MECHANICAL-Mechanical-Assembly-outer.png",
      inner: "https://i.ibb.co/tT2zgV3b/MECHANICAL-Mechanical-Assembly-inner.png",
      portrait: "https://i.ibb.co/tT2zgV3b/MECHANICAL-Mechanical-Assembly-inner.png",
      seated: "https://i.ibb.co/tT2zgV3b/MECHANICAL-Mechanical-Assembly-inner.png",
      standing: "https://i.ibb.co/dJQZG9Cg/MECHANICAL-Mechanical-Assembly-system.png",
      durability: "https://i.ibb.co/hxcYtg7X/MECHANICAL-Mechanical-Assembly-main.png",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Đức Long thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner gia công cơ khí, lưới sản phẩm và các dự án tiêu biểu trong một màn hình.",
        portrait: "Cầm dọc như một cuốn catalogue: bố cục thu gọn như trên tablet, các nhóm sản phẩm cuộn dọc dễ xem.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, thẻ sản phẩm lớn và nút liên hệ ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem hình ảnh sản phẩm và dự án ở góc nhìn thoải mái, như đang lật một cuốn catalogue cơ khí.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu xanh dương và đỏ, kiểu chữ và logo bánh răng ĐL nhìn rõ từ xa.",
        durability: "Xanh dương và đỏ từ logo Đức Long được dùng nhất quán trên mọi màn hình, từ banner đến thẻ sản phẩm và nút liên hệ."
      },
      figma:
        "https://www.figma.com/proto/TODO",
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A mechanical company, and a website that must show precise, dependable work",
        text: "Đức Long makes and assembles mechanical parts for industry. Buyers compare many suppliers, so the website had to show real products and projects, explain the company's strengths and make contact easy.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Metal parts look similar in photos, so each product needs a clear photo and name" },
              { n: "02", t: "Business customers want proof of quality, delivery time and support" },
              { n: "03", t: "Products are made to order, so the site must lead people to ask for a quote" },
              { n: "04", t: "Visitors should be guided to one action: see the work and contact the company" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Analysis",
        title: "From the customer's journey, find where people may leave",
        text: "Looking at the path from landing on the page to asking for a quote, there are a few points where customers tend to stop.",
        blocks: [
          { type: "callout", text: "Biggest bottleneck: customers must see real work and the reasons to trust the company on the first screens." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",       d: "Search · social media · referral",         c: 2, r: 1 },
              { id: "b", t: "First screen",       d: "Logo · machining photo · contact button",  c: 2, r: 2 },
              { id: "c", t: "Browse the products", d: "Parts · assemblies · materials",          c: 1, r: 3 },
              { id: "d", t: "Check the strengths", d: "On time · support · made to order",       c: 3, r: 3 },
              { id: "e", t: "Ask for a quote",    d: "Call button · message",                    c: 2, r: 4, hl: true }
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
        title: "Industrial blue with a red accent, used the same way on every screen",
        text: "The identity grows from the gear logo: a strong blue for trust and precision, a red accent for key actions and highlights, and a white base so photos of metal and machines stay in focus. One clear type system keeps product names and headings easy to read.",
        blocks: [
          { type: "image", src: "https://i.ibb.co/dJQZG9Cg/MECHANICAL-Mechanical-Assembly-system.png", alt: "Color and typography system" },
          {
            type: "chips",
            items: [
              { v: "Blue for trust and precision" },
              { v: "Red for key actions and highlights" },
              { v: "White base so product photos stand out" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "Make the first screens show the work, the products and the strengths",
        text: "The layout is built in three steps: a banner with real machining, a product grid with featured projects, and a strengths section that builds trust.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with real machining",
            text: "A large photo of a metal part being machined, with the logo and a contact button, tells customers what the company does before they read a word.",
            chips: [
              { k: "Before", v: "Small photos in a list" },
              { k: "After", v: "Real machining photo on the first screen" },
              { k: "Result", v: "Trust built right away" }
            ],
            img: "https://i.ibb.co/Jjw6dVZ1/MECHANICAL-Mechanical-Assembly-brand.png"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "A product grid with featured projects",
            text: "Each product gets a card with a clear photo and a short name, followed by a block of featured projects, so customers see both what is made and what has been delivered.",
            chips: [
              { k: "Before", v: "A text-only product list" },
              { k: "After", v: "One photo card per product, plus projects" },
              { k: "Result", v: "Faster to find the right product" }
            ],
            img: "https://i.ibb.co/tT2zgV3b/MECHANICAL-Mechanical-Assembly-inner.png"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "A strengths section that builds trust",
            text: "Five short points around a photo of the team, such as on-time delivery, 24/7 support, fair price and made to order, explain why customers can rely on the company.",
            chips: [
              { k: "Before", v: "A long paragraph about the company" },
              { k: "After", v: "Five icon points around a team photo" },
              { k: "Result", v: "Clear message, more contact" }
            ],
            img: "https://i.ibb.co/QFcM3hVC/MECHANICAL-Mechanical-Assembly-outer.png"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for a mechanical company website",
        text: "From this project, the process goes from brand feeling to the customer's action, and can be reused for the next manufacturing and industrial websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Check on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "3", d: "Blue, red and white, used on every screen" },
              { k: "Key actions", v: "2", d: "See the work, then ask for a quote" }
            ]
          },
          { type: "image", src: "https://i.ibb.co/s91j2FhR/MECHANICAL-Mechanical-Assembly-main1.png", alt: "Final result" }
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