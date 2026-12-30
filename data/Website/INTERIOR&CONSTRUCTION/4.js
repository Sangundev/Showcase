// website consulting construction 1
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-consulting-construction-1",
  file: "website-consulting-construction-1",
  name: "Đồng Tâm - Consulting & Construction Website",
  imgs: [
    "assets/img/website/35DGMKBg-INTERIOR-CONSTRUCTION-consulting-construction-main.webp",
    "assets/img/website/nhDCkn8-INTERIOR-CONSTRUCTION-consulting-construction-main1.webp"
  ],
  price: 0,
  color: "#1f5a8f",
  dots: ["#1f5a8f", "#f2c230"],
  isNew: 1,
  kind: "case",
  brand: "Đồng Tâm",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Consulting & Construction",

  detail: {
    popup: true,
    eyebrow: "CASE 37 · WEB DESIGN · CONSULTING & CONSTRUCTION",
    title: "Đồng Tâm",
    lead: "A clear blue and yellow website that shows a local construction company as dedicated, trustworthy and well built.",
    desc: "Website design for Xây Dựng Đồng Tâm in Cần Thơ. The blue and yellow identity comes from the ĐT logo, backed by large photos of finished houses, a section of real construction projects, a short company introduction, and a simple way to ask for advice. Designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" }
    ],
    hero: "assets/img/website/bggSgHkV-IINTERIOR-CONSTRUCTION-consulting-construction-brand.webp",
    duo: {
      src: "assets/duo/index.html",
      outer: "assets/img/website/fYJxHL1X-INTERIOR-CONSTRUCTION-consulting-construction-outer.webp",
      inner: "assets/img/website/JwxBmTc4-INTERIOR-CONSTRUCTION-consulting-construction-inner.webp",
      portrait: "assets/img/website/JwxBmTc4-INTERIOR-CONSTRUCTION-consulting-construction-inner.webp",
      seated: "assets/img/website/JwxBmTc4-INTERIOR-CONSTRUCTION-consulting-construction-inner.webp",
      standing: "assets/img/website/gFmp8k0k-INTERIOR-CONSTRUCTION-consulting-construction-system.webp",
      durability: "assets/img/website/bggSgHkV-IINTERIOR-CONSTRUCTION-consulting-construction-brand.webp",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Xây Dựng Đồng Tâm thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner công trình, giới thiệu công ty và lưới công trình thi công thực tế trong một màn hình.",
        portrait: "Cầm dọc như một cuốn album công trình: bố cục thu gọn như trên tablet, các công trình cuộn dọc dễ xem.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, ảnh công trình lớn và nút liên hệ ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem hình ảnh công trình ở góc nhìn thoải mái, như đang lật một cuốn album thi công.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu xanh dương và vàng, kiểu chữ và logo ĐT nhìn rõ từ xa.",
        durability: "Xanh dương và vàng từ logo Đồng Tâm được dùng nhất quán trên mọi màn hình, từ banner đến thẻ công trình và nút liên hệ."
      },
      figma:
        "https://www.figma.com/proto/Hy1GvREEsd7Ff7gaT4uRkf/xaydung_buithientinh_3169220_25_t7?node-id=141-1351&t=Wn4fCJ0pgsYZqtQF-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=141%3A1351&show-proto-sidebar=1",
      figmaImg: "assets/img/website/Pz4fLHHS-Open-in-Figma.webp"
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A local construction company, and a website that must feel dedicated and reliable",
        text: "Đồng Tâm designs and builds houses in Cần Thơ and the Mekong Delta. Customers entrust their home to the builder, so the website had to show real projects, explain the company’s values and make asking for advice easy.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Building a home is a big decision, so the site must build trust before anything else" },
              { n: "02", t: "Customers want to see real, finished houses, not only plans" },
              { n: "03", t: "The company is local, so its area and values should be clear" },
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
          { type: "callout", text: "Biggest bottleneck: customers must see real finished houses and a short, clear introduction on the first screens." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",          d: "Search · social media · referral",    c: 2, r: 1 },
              { id: "b", t: "First screen",          d: "Logo · house photo · contact button", c: 2, r: 2 },
              { id: "c", t: "Read the introduction", d: "Who we are · area · values",          c: 1, r: 3 },
              { id: "d", t: "Check the projects",    d: "Houses · locations · details",        c: 3, r: 3 },
              { id: "e", t: "Ask for advice",        d: "Call button · message",               c: 2, r: 4, hl: true }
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
        title: "Trustworthy blue with a warm yellow accent, used the same way on every screen",
        text: "The identity grows from the ĐT logo: a deep blue for trust and stability, a warm yellow accent for friendly highlights, and a white base so photos of houses stay in focus. One clear type system keeps headings and project names easy to read.",
        blocks: [
          { type: "image", src: "assets/img/website/gFmp8k0k-INTERIOR-CONSTRUCTION-consulting-construction-system.webp", alt: "Color and typography system of the Đồng Tâm website" },
          {
            type: "chips",
            items: [
              { v: "Blue for trust and stability" },
              { v: "Yellow for friendly highlights" },
              { v: "White base so house photos stand out" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "Make the first screens show the houses, the story and how to get advice",
        text: "The layout is built in three steps: a banner with a real house, a short company introduction, and a grid of real construction projects.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with a real house",
            text: "A large photo of a modern house with green terraces, with the logo and a contact button, tells customers what the company builds before they read a word.",
            chips: [
              { k: "Before", v: "Small photos in a list" },
              { k: "After", v: "Real house photo on the first screen" },
              { k: "Result", v: "Trust built right away" }
            ],
            img: "assets/img/website/bggSgHkV-IINTERIOR-CONSTRUCTION-consulting-construction-brand.webp"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "A grid of real construction projects",
            text: "Finished houses are shown as photo cards under “Real construction projects”, so customers can compare styles and see the quality of the work.",
            chips: [
              { k: "Before", v: "Projects hidden in a long page" },
              { k: "After", v: "A clear photo grid of projects" },
              { k: "Result", v: "Easier to compare and trust" }
            ],
            img: "assets/img/website/JwxBmTc4-INTERIOR-CONSTRUCTION-consulting-construction-inner.webp"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "A short company introduction",
            text: "An “About us” section with a large title, a short paragraph and a “Discover more” button explains who the company is, where it works and what it values.",
            chips: [
              { k: "Before", v: "A long, dense company profile" },
              { k: "After", v: "A short introduction with one button" },
              { k: "Result", v: "Clear message, more contact" }
            ],
            img: "assets/img/website/fYJxHL1X-INTERIOR-CONSTRUCTION-consulting-construction-outer.webp"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for a local construction website",
        text: "From this project, the process goes from brand feeling to the customer’s action, and can be reused for the next construction and consulting websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Check on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "3", d: "Blue, yellow and white, used on every screen" },
              { k: "Key actions", v: "2", d: "See the projects, then ask for advice" }
            ]
          },
          { type: "image", src: "assets/img/website/nhDCkn8-INTERIOR-CONSTRUCTION-consulting-construction-main1.webp", alt: "Final result of the Đồng Tâm website" }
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