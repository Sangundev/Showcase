// website decorate 1
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-decorate-1",
  file: "website-decorate-1",
  name: "Gia Khang Corp - Decoration & Furniture Website",
  imgs: [
    "assets/img/website/jZvjMHQL-INTERIOR-CONSTRUCTION-decorate-main.webp",
    "assets/img/website/7tSZFqNH-INTERIOR-CONSTRUCTION-decorate-main1.webp"
  ],
  price: 0,
  color: "#6b4a2f",
  dots: ["#6b4a2f", "#d4a017"],
  isNew: 1,
  kind: "case",
  brand: "Gia Khang Corp",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Decorate",

  detail: {
    popup: true,
    eyebrow: "CASE 38 · WEB DESIGN · DECORATE",
    title: "Gia Khang Corp",
    lead: "A warm brown and gold website that shows decoration and furniture as elegant, comfortable and easy to choose.",
    desc: "Website design for Gia Khang Corp, a decoration and furniture company. The warm brown and gold identity comes from the logo, backed by large photos of classic interior spaces, clear best-selling product cards with a contact price, a short company introduction, and a simple way to ask for advice. Designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" }
    ],
    hero: "assets/img/website/N6RqgcTX-INTERIOR-CONSTRUCTION-decorate-brand.webp",
    duo: {
      src: "assets/duo/index.html",
      outer: "assets/img/website/ZpQtn1QJ-INTERIOR-CONSTRUCTION-decorate-outer.webp",
      inner: "assets/img/website/ycxjJrW5-INTERIOR-CONSTRUCTION-decorate-inner.webp",
      portrait: "assets/img/website/ycxjJrW5-INTERIOR-CONSTRUCTION-decorate-inner.webp",
      seated: "assets/img/website/ycxjJrW5-INTERIOR-CONSTRUCTION-decorate-inner.webp",
      standing: "assets/img/website/jvzvHCBB-INTERIOR-CONSTRUCTION-decorate-system.webp",
      durability: "assets/img/website/N6RqgcTX-INTERIOR-CONSTRUCTION-decorate-brand.webp",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Gia Khang Corp thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner không gian nội thất, sản phẩm bán chạy và phần giới thiệu trong một màn hình.",
        portrait: "Cầm dọc như một cuốn catalogue nội thất: bố cục thu gọn như trên tablet, các sản phẩm cuộn dọc dễ xem.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, thẻ sản phẩm lớn và nút liên hệ ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem hình ảnh không gian nội thất ở góc nhìn thoải mái, như đang lật một cuốn catalogue thiết kế.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu nâu be và vàng gold, kiểu chữ và logo Gia Khang Corp nhìn rõ từ xa.",
        durability: "Nâu be và vàng gold từ logo Gia Khang Corp được dùng nhất quán trên mọi màn hình, từ banner đến thẻ sản phẩm và nút liên hệ."
      },
      figma:
        "https://www.figma.com/proto/BeQBxxSHZQthltLxbcd3rK/noithat_giakhangcorp?node-id=835-1861&t=FIsYn72O41WTRjxy-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=835%3A1861",
      figmaImg: "assets/img/website/Pz4fLHHS-Open-in-Figma.webp"
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A decoration and furniture company, and a website that must feel warm and elegant",
        text: "Gia Khang Corp supplies decoration and furniture for homes. Customers choose by feeling, so the website had to show beautiful spaces, present best-selling products clearly and make asking for a price easy.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Furniture is chosen by look and feeling, so photos must be large and inviting" },
              { n: "02", t: "Customers want to see products and whole rooms, not only single items" },
              { n: "03", t: "Prices depend on the product, so the site must lead people to ask for a price" },
              { n: "04", t: "Visitors should be guided to one action: pick a product and contact the company" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Analysis",
        title: "From the customer’s journey, find where people may leave",
        text: "Looking at the path from landing on the page to asking for a price, there are a few points where customers tend to stop.",
        blocks: [
          { type: "callout", text: "Biggest bottleneck: customers must see beautiful real spaces and a clear way to ask for a price on the first screens." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",           d: "Search · social media · referral",       c: 2, r: 1 },
              { id: "b", t: "First screen",           d: "Logo · interior photo · contact button", c: 2, r: 2 },
              { id: "c", t: "Browse best sellers",    d: "Products · photos · contact price",      c: 1, r: 3 },
              { id: "d", t: "Read about the company", d: "Who we are · services · values",         c: 3, r: 3 },
              { id: "e", t: "Ask for a price",        d: "Call button · message",                  c: 2, r: 4, hl: true }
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
        title: "Warm beige and brown with a gold accent, used the same way on every screen",
        text: "The identity grows from the Gia Khang Corp logo: warm beiges and browns for comfort and calm, a gold accent for an elegant touch, and soft light tones so photos of interiors stay in focus. One clear type system keeps product names and headings easy to read.",
        blocks: [
          { type: "image", src: "assets/img/website/jvzvHCBB-INTERIOR-CONSTRUCTION-decorate-system.webp", alt: "Color and typography system of the Gia Khang Corp website" },
          {
            type: "chips",
            items: [
              { v: "Beige and brown for comfort and calm" },
              { v: "Gold for an elegant touch" },
              { v: "Light base so interior photos stand out" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "Make the first screens show the space, the products and how to ask for a price",
        text: "The layout is built in three steps: a banner with a real interior, a short company introduction, and best-selling products with a clear contact action.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with a real interior",
            text: "A large photo of a classic bedroom with a carved headboard, with the logo and a contact button, tells customers what the company offers before they read a word.",
            chips: [
              { k: "Before", v: "Small photos in a list" },
              { k: "After", v: "Real interior photo on the first screen" },
              { k: "Result", v: "Trust built right away" }
            ],
            img: "assets/img/website/N6RqgcTX-INTERIOR-CONSTRUCTION-decorate-brand.webp"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "A short company introduction",
            text: "An introduction block with a photo, the company name and a short paragraph explains who Gia Khang Corp is and what it offers.",
            chips: [
              { k: "Before", v: "A long, dense company text" },
              { k: "After", v: "A short introduction with a photo" },
              { k: "Result", v: "Clear message, easier to trust" }
            ],
            img: "assets/img/website/ycxjJrW5-INTERIOR-CONSTRUCTION-decorate-inner.webp"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "Best-selling products with a contact price",
            text: "Each product card shows a clear photo, a name and “Price: Contact” in a visible color, so a customer who likes a product knows exactly what to do next.",
            chips: [
              { k: "Before", v: "Products listed without a clear next step" },
              { k: "After", v: "Photo cards with a contact price" },
              { k: "Result", v: "More inquiries, less searching" }
            ],
            img: "assets/img/website/ZpQtn1QJ-INTERIOR-CONSTRUCTION-decorate-outer.webp"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for a decoration and furniture website",
        text: "From this project, the process goes from brand feeling to the customer’s action, and can be reused for the next furniture and decoration websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Check on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "3", d: "Beige, brown and gold, used on every screen" },
              { k: "Key actions", v: "2", d: "Pick a product, then ask for a price" }
            ]
          },
          { type: "image", src: "assets/img/website/7tSZFqNH-INTERIOR-CONSTRUCTION-decorate-main1.webp", alt: "Final result of the Gia Khang Corp website" }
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