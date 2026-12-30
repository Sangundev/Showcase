// website interior 1
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-interior-1",
  file: "website-interior-1",
  name: "Danboo Decor - Interior Design Website",
  imgs: [
    "assets/img/website/27mwkY1Q-INTERIOR-CONSTRUCTION-Interior-main.webp",
    "assets/img/website/G4xMRtMQ-INTERIOR-CONSTRUCTION-Interior-main1.webp"
  ],
  price: 0,
  color: "#0b3a6e",
  dots: ["#0b3a6e", "#c9a227"],
  isNew: 1,
  kind: "case",
  brand: "Danboo Decor",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Interior",

  detail: {
    popup: true,
    eyebrow: "CASE 34 · WEB DESIGN · INTERIOR",
    title: "Danboo Decor",
    lead: "A calm navy and gold website that shows interior design as complete, elegant and easy to trust.",
    desc: "Website design for Danboo Decor, an interior design and construction company. The navy and gold identity comes from the logo, backed by large photos of finished living spaces, clear product and project blocks, a short company introduction, and a simple way to ask for a consultation. Designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" }
    ],
    hero: "assets/img/website/ksHZyBcQ-INTERIOR-CONSTRUCTION-Interior-brand.webp",
    duo: {
      src: "assets/duo/index.html",
      outer: "assets/img/website/CpvyyC5X-INTERIOR-CONSTRUCTION-Interior-outer.webp",
      inner: "assets/img/website/WCD5Qkg-INTERIOR-CONSTRUCTION-Interior-inner.webp",
      portrait: "assets/img/website/WCD5Qkg-INTERIOR-CONSTRUCTION-Interior-inner.webp",
      seated: "assets/img/website/WCD5Qkg-INTERIOR-CONSTRUCTION-Interior-inner.webp",
      standing: "assets/img/website/VcYXtttC-INTERIOR-CONSTRUCTION-Interior-system.webp",
      durability: "assets/img/website/ksHZyBcQ-INTERIOR-CONSTRUCTION-Interior-brand.webp",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Danboo Decor thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner không gian nội thất, lưới sản phẩm và phần giới thiệu trong một màn hình.",
        portrait: "Cầm dọc như một cuốn album nội thất: bố cục thu gọn như trên tablet, các không gian cuộn dọc dễ xem.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, thẻ sản phẩm lớn và nút tư vấn ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem hình ảnh không gian nội thất ở góc nhìn thoải mái, như đang lật một cuốn catalogue thiết kế.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu xanh navy và vàng gold, kiểu chữ và logo Danboo Decor nhìn rõ từ xa.",
        durability: "Xanh navy và vàng gold từ logo Danboo Decor được dùng nhất quán trên mọi màn hình, từ banner đến thẻ sản phẩm và nút tư vấn."
      },
      figma:
        "https://www.figma.com/proto/XHIfRaLDPGugRAaGAvEAEA/noithat_danboo?node-id=3730-2310&t=5oMpij0H5rRSM1T5-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3730%3A2310",
      figmaImg: "assets/img/website/Pz4fLHHS-Open-in-Figma.webp"
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "An interior company, and a website that must show finished spaces with care",
        text: "Danboo Decor designs and builds interiors for homes and offices. Customers choose based on what they can picture, so the website had to show real spaces clearly, explain the approach simply and make asking for a consultation easy.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Interior photos look alike at a glance, so each space needs a clear name and style" },
              { n: "02", t: "Customers want proof that the company can design and build a complete space" },
              { n: "03", t: "Every project is different, so the site must lead people to ask for a consultation" },
              { n: "04", t: "Visitors should be guided to one action: see the work and ask for advice" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Analysis",
        title: "From the customer’s journey, find where people may leave",
        text: "Looking at the path from landing on the page to asking for a consultation, there are a few points where customers tend to stop.",
        blocks: [
          { type: "callout", text: "Biggest bottleneck: customers must see real finished spaces and a way to ask for advice on the first screens." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",           d: "Search · social media · referral",       c: 2, r: 1 },
              { id: "b", t: "First screen",           d: "Logo · interior photo · consult button", c: 2, r: 2 },
              { id: "c", t: "Browse the products",    d: "Furniture · rooms · materials",          c: 1, r: 3 },
              { id: "d", t: "Read about the team",    d: "Approach · experience · services",       c: 3, r: 3 },
              { id: "e", t: "Ask for a consultation", d: "Call button · message",                  c: 2, r: 4, hl: true }
            ],
            edges: [
              ["a", "b"], ["b", "c"], ["b", "d"], ["c", "e"], ["d", "e"]
            ]
          }
        ]
      },

      /* ---------- 03 ---------- */
      {
        label: "Brand System",
        title: "Deep navy with a gold accent, used the same way on every screen",
        text: "The identity grows from the Danboo Decor logo: a deep navy for trust and structure, a warm gold accent for a refined touch, and a white base so photos of interiors stay in focus. One clear type system keeps headings and project names easy to read.",
        blocks: [
          { type: "image", src: "assets/img/website/VcYXtttC-INTERIOR-CONSTRUCTION-Interior-system.webp", alt: "Color and typography system of the Danboo Decor website" },
          {
            type: "chips",
            items: [
              { v: "Navy for trust and structure" },
              { v: "Gold for a refined touch" },
              { v: "White base so interior photos stand out" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "Make the first screens show the spaces, the products and how to get advice",
        text: "The layout is built in three steps: a banner with a finished space, a product grid with clear photos, and a short introduction that builds trust.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with a finished space",
            text: "A large photo of a modern double-height living room, with the logo and a consult button, tells customers what the company creates before they read a word.",
            chips: [
              { k: "Before", v: "Small photos in a list" },
              { k: "After", v: "Real interior photo on the first screen" },
              { k: "Result", v: "Trust built right away" }
            ],
            img: "assets/img/website/ksHZyBcQ-INTERIOR-CONSTRUCTION-Interior-brand.webp"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "A product grid with clear photos",
            text: "Each product or room gets a card with a clear photo and a short name, so customers find the style they like.",
            chips: [
              { k: "Before", v: "A text-only product list" },
              { k: "After", v: "One photo card per product" },
              { k: "Result", v: "Faster to find the right style" }
            ],
            img: "assets/img/website/WCD5Qkg-INTERIOR-CONSTRUCTION-Interior-inner.webp"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "A short introduction that builds trust",
            text: "A section with the company name, a short paragraph about its approach and a “Discover more” button explains who the company is and invites customers to learn more.",
            chips: [
              { k: "Before", v: "A long, dense company text" },
              { k: "After", v: "A short introduction with one button" },
              { k: "Result", v: "Clear message, more contact" }
            ],
            img: "assets/img/website/CpvyyC5X-INTERIOR-CONSTRUCTION-Interior-outer.webp"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for an interior design website",
        text: "From this project, the process goes from brand feeling to the customer’s action, and can be reused for the next interior and construction websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Check on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "3", d: "Navy, gold and white, used on every screen" },
              { k: "Key actions", v: "2", d: "See the work, then ask for a consultation" }
            ]
          },
          { type: "image", src: "assets/img/website/G4xMRtMQ-INTERIOR-CONSTRUCTION-Interior-main1.webp", alt: "Final result of the Danboo Decor website" }
        ]
      }
    ],
    contact: {
      email: "nguyenngocsang1682@gmail.com",
      chatLabel: "Zalo",
      chat: "037 405 9466",
      cv: "https://drive.google.com/file/d/1FMXgmO621BJzMf6jBqnUB1yMAn4HtWCn/view"
    }
  }
});