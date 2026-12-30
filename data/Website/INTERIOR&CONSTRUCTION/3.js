// website design construction 1
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-design-construction-1",
  file: "website-design-construction-1",
  name: "Thacons - Design & Construction Website",
  imgs: [
    "assets/img/website/5xhzKtvf-INTERIOR-CONSTRUCTION-design-construction-main.webp",
    "assets/img/website/vC1Gksw6-INTERIOR-CONSTRUCTION-design-construction.webp"
  ],
  price: 0,
  color: "#3a3d42",
  dots: ["#3a3d42", "#e0a800"],
  isNew: 1,
  kind: "case",
  brand: "Thacons",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Design & Construction",

  detail: {
    popup: true,
    eyebrow: "CASE 36 · WEB DESIGN · DESIGN & CONSTRUCTION",
    title: "Thacons",
    lead: "A solid charcoal and gold website that presents design and construction as reliable, durable and professional.",
    desc: "Website design for Thacons, the design and construction brand of Tha Holdings. The charcoal and gold identity comes from the logo, backed by large photos of finished villas and houses, a clear working process, featured projects, and a simple way to ask for advice. Designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" }
    ],
    hero: "assets/img/website/rfTLDDp6-IINTERIOR-CONSTRUCTION-design-construction-brand.webp",
    duo: {
      src: "assets/duo/index.html",
      outer: "assets/img/website/bMymwPdV-INTERIOR-CONSTRUCTION-design-construction-outer.webp",
      inner: "assets/img/website/BHp7mLpP-INTERIOR-CONSTRUCTION-design-construction-inner.webp",
      portrait: "assets/img/website/BHp7mLpP-INTERIOR-CONSTRUCTION-design-construction-inner.webp",
      seated: "assets/img/website/BHp7mLpP-INTERIOR-CONSTRUCTION-design-construction-inner.webp",
      standing: "assets/img/website/whVp2Ftm-INTERIOR-CONSTRUCTION-design-construction-system.webp",
      durability: "assets/img/website/rfTLDDp6-IINTERIOR-CONSTRUCTION-design-construction-brand.webp",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Thacons thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner công trình, giới thiệu công ty, quy trình làm việc và dự án nổi bật trong một màn hình.",
        portrait: "Cầm dọc như một cuốn portfolio xây dựng: bố cục thu gọn như trên tablet, các dự án cuộn dọc dễ xem.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, ảnh công trình lớn và nút tư vấn ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem hình ảnh công trình ở góc nhìn thoải mái, như đang lật một cuốn album thi công.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu xám than và vàng, kiểu chữ và logo THACONS nhìn rõ từ xa.",
        durability: "Xám than và vàng từ logo Thacons được dùng nhất quán trên mọi màn hình, từ banner đến thẻ dự án và nút tư vấn."
      },
      figma:
        "https://www.figma.com/proto/wfNdCFoOzVLPNyzuClxcTg/xaydung_thaholdings?node-id=3770-1461&t=31XTECl1OdfV6ddH-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3770%3A1461",
      figmaImg: "assets/img/website/Pz4fLHHS-Open-in-Figma.webp"
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A design and construction brand, and a website that must feel solid and trustworthy",
        text: "Thacons designs and builds houses and villas under Tha Holdings. Customers invest a lot and want a partner they can rely on, so the website had to show real projects, explain the working process and make asking for advice easy.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Building is a big investment, so the site must build trust before anything else" },
              { n: "02", t: "Customers want to see finished villas and houses, not only plans" },
              { n: "03", t: "The working process must be clear so customers know what to expect" },
              { n: "04", t: "Visitors should be guided to one action: see the projects and ask for advice" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Analysis",
        title: "From the customer’s journey, find where people may leave",
        text: "Looking at the path from landing on the page to asking for advice, there are a few points where customers tend to stop.",
        blocks: [
          { type: "callout", text: "Biggest bottleneck: customers must see real projects and a clear working process on the first screens." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",                   d: "Search · social media · referral",      c: 2, r: 1 },
              { id: "b", t: "First screen",                   d: "Logo · project photo · consult button", c: 2, r: 2 },
              { id: "c", t: "Read the introduction",          d: "Mission · experience · values",         c: 1, r: 3 },
              { id: "d", t: "Check the process and projects", d: "Steps · featured projects",             c: 3, r: 3 },
              { id: "e", t: "Ask for advice",                 d: "Call button · message",                 c: 2, r: 4, hl: true }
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
        title: "Charcoal with a gold accent, used the same way on every screen",
        text: "The identity grows from the THACONS logo: a charcoal gray for strength and stability, a warm gold accent for key highlights, and a white base so photos of buildings stay in focus. One clear type system keeps headings and project names easy to read.",
        blocks: [
          { type: "image", src: "assets/img/website/whVp2Ftm-INTERIOR-CONSTRUCTION-design-construction-system.webp", alt: "Color and typography system of the Thacons website" },
          {
            type: "chips",
            items: [
              { v: "Charcoal for strength and stability" },
              { v: "Gold for key highlights" },
              { v: "White base so building photos stand out" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "Make the first screens show the projects, the process and how to get advice",
        text: "The layout is built in three steps: a banner with a real building, a clear introduction of the company, and a working process with featured projects.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with a real building",
            text: "A large photo of a finished house with green terraces, with the logo and a consult button, tells customers what the company builds before they read a word.",
            chips: [
              { k: "Before", v: "Small photos in a list" },
              { k: "After", v: "Real building photo on the first screen" },
              { k: "Result", v: "Trust built right away" }
            ],
            img: "assets/img/website/rfTLDDp6-IINTERIOR-CONSTRUCTION-design-construction-brand.webp"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "A working process with featured projects",
            text: "A dark section shows the steps of the working process, followed by featured projects with photos, so customers know how the work goes and what the result looks like.",
            chips: [
              { k: "Before", v: "The process explained in a long text" },
              { k: "After", v: "Clear steps with icons, then projects" },
              { k: "Result", v: "Easier to understand and trust" }
            ],
            img: "assets/img/website/BHp7mLpP-INTERIOR-CONSTRUCTION-design-construction-inner.webp"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "A short introduction of the company",
            text: "An “About the company” section with a large title, a short paragraph and a “Discover more” button explains who Tha Holdings is and invites customers to learn more.",
            chips: [
              { k: "Before", v: "A long, dense company profile" },
              { k: "After", v: "A short introduction with one button" },
              { k: "Result", v: "Clear message, more contact" }
            ],
            img: "assets/img/website/bMymwPdV-INTERIOR-CONSTRUCTION-design-construction-outer.webp"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for a construction company website",
        text: "From this project, the process goes from brand feeling to the customer’s action, and can be reused for the next design and construction websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Check on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "3", d: "Charcoal, gold and white, used on every screen" },
              { k: "Key actions", v: "2", d: "See the projects, then ask for advice" }
            ]
          },
          { type: "image", src: "assets/img/website/vC1Gksw6-INTERIOR-CONSTRUCTION-design-construction.webp", alt: "Final result of the Thacons website" }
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