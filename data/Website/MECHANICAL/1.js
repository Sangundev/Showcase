// website mechanical 1
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-mechanical-1",
  file: "website-mechanical-1",
  name: "Đức Long - Mechanical Assembly Website",
  imgs: [
    "assets/img/website/hxcYtg7X-MECHANICAL-Mechanical-Assembly-main.webp",
    "assets/img/website/s91j2FhR-MECHANICAL-Mechanical-Assembly-main1.webp"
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
    lead: "A bold blue and red website that showcases precise mechanical work, real products and a team customers can rely on.",
    desc: "Website design for Đức Long, a mechanical machining and assembly company. The blue and red identity comes from the gear logo and is paired with large photos of machining and metal parts, clear product cards, a strengths section (on-time delivery, 24/7 support) and a simple way to get in touch. Designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" },
      { k: "Tool", v: "Figma" },
      { k: "Platform", v: "Website · Mobile-first" }
    ],
    hero: "assets/img/website/Jjw6dVZ1-MECHANICAL-Mechanical-Assembly-brand.webp",
    duo: {
      src: "assets/duo/index.html",
      outer: "assets/img/website/QFcM3hVC-MECHANICAL-Mechanical-Assembly-outer.webp",
      inner: "assets/img/website/tT2zgV3b-MECHANICAL-Mechanical-Assembly-inner.webp",
      portrait: "assets/img/website/tT2zgV3b-MECHANICAL-Mechanical-Assembly-inner.webp",
      seated: "assets/img/website/tT2zgV3b-MECHANICAL-Mechanical-Assembly-inner.webp",
      standing: "assets/img/website/dJQZG9Cg-MECHANICAL-Mechanical-Assembly-system.webp",
      durability: "assets/img/website/Jjw6dVZ1-MECHANICAL-Mechanical-Assembly-brand.webp",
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
        "https://www.figma.com/proto/iHPJowZ739AdJbl4uiuto2/cokhi_nguyenvanminh_1634024_t11_lt?node-id=7-1449&t=MMmeOGns9eMn0Jwr-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=7%3A1449",
      figmaImg: "assets/img/website/Pz4fLHHS-Open-in-Figma.webp",
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A mechanical company whose website must show precise, dependable work",
        text: "Đức Long manufactures and assembles mechanical parts for industry. Buyers compare many suppliers, so the website had to show real products and projects, explain the company's strengths and make contact easy.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Metal parts look alike in photos, so every product needs a clear image and name" },
              { n: "02", t: "Business customers look for proof of quality, delivery time and support" },
              { n: "03", t: "Products are made to order, so the site must lead visitors to request a quote" },
              { n: "04", t: "Visitors should be guided to one action: see the work, then contact the company" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Analysis",
        title: "Mapping the customer journey to find where people drop off",
        text: "Looking at the path from landing on the page to requesting a quote, there are a few points where customers tend to stop.",
        blocks: [
          { type: "callout", text: "Biggest bottleneck: customers must see real work and reasons to trust the company on the first screens." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",        d: "Search · social media · referral",         c: 2, r: 1 },
              { id: "b", t: "First screen",        d: "Logo · machining photo · contact button",  c: 2, r: 2 },
              { id: "c", t: "Browse products",     d: "Parts · assemblies · materials",           c: 1, r: 3 },
              { id: "d", t: "Check the strengths", d: "On time · support · made to order",        c: 3, r: 3 },
              { id: "e", t: "Request a quote",     d: "Call button · message",                    c: 2, r: 4, hl: true }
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
        title: "Industrial blue with a red accent, applied consistently on every screen",
        text: "The identity grows from the gear logo: a strong blue for trust and precision, a red accent for key actions and highlights, and a white base that keeps photos of metal and machines in focus. A single type system keeps product names and headings easy to read.",
        blocks: [
          { type: "image", src: "assets/img/website/dJQZG9Cg-MECHANICAL-Mechanical-Assembly-system.webp", alt: "Color and typography system" },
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
        title: "The first screens show the work, the products and the strengths",
        text: "The layout is built in three steps: a banner with real machining, a product grid with featured projects, and a strengths section that builds trust.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with real machining",
            text: "A large photo of a metal part being machined, together with the logo and a contact button, tells customers what the company does before they read a word.",
            chips: [
              { k: "Before", v: "Small photos in a list" },
              { k: "After", v: "Real machining photo on the first screen" },
              { k: "Result", v: "Trust built right away" }
            ],
            img: "assets/img/website/Jjw6dVZ1-MECHANICAL-Mechanical-Assembly-brand.webp"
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
            img: "assets/img/website/tT2zgV3b-MECHANICAL-Mechanical-Assembly-inner.webp"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "A strengths section that builds trust",
            text: "Five short points around a team photo, such as on-time delivery, 24/7 support, fair pricing and made-to-order production, explain why customers can rely on the company.",
            chips: [
              { k: "Before", v: "A long paragraph about the company" },
              { k: "After", v: "Five icon points around a team photo" },
              { k: "Result", v: "Clearer message, more enquiries" }
            ],
            img: "assets/img/website/QFcM3hVC-MECHANICAL-Mechanical-Assembly-outer.webp"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for a mechanical company website",
        text: "The process moves from brand feeling to customer action, and can be reused for future manufacturing and industrial websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Test on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "3", d: "Blue, red and white, used on every screen" },
              { k: "Key actions", v: "2", d: "See the work, then request a quote" }
            ]
          },
          { type: "image", src: "assets/img/website/s91j2FhR-MECHANICAL-Mechanical-Assembly-main1.webp", alt: "Final result" }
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