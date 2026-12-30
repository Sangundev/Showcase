// website construction 1
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-construction-1",
  file: "website-construction-1",
  name: "Thành Phát - Turnkey Home Construction Website",
  imgs: [
    "assets/img/website/gbBgjQtj-INTERIOR-CONSTRUCTION-CONSTRUCTION-main.webp",
    "assets/img/website/DP4L49c7-i-Phone-Duo-Mockup.webp"
  ],
  price: 0,
  color: "#f28c1e",
  dots: ["#f28c1e", "#1fb5a8"],
  isNew: 1,
  kind: "case",
  brand: "Thành Phát",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Construction",

  detail: {
    popup: true,
    eyebrow: "CASE 39 · WEB DESIGN · CONSTRUCTION",
    title: "Thành Phát",
    lead: "A bright orange and teal website that shows turnkey home building as clear, honest and easy to trust.",
    desc: "Website design for Thành Phát, a turnkey house construction company in Hồ Chí Minh City and Bình Dương. The orange and teal identity comes from the house logo, backed by real photos of building sites, a short company introduction, featured projects, a “why choose us” section and news, with a simple way to ask for advice. Designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" }
    ],
    hero: "assets/img/website/M51GNTfM-INTERIOR-CONSTRUCTION-CONSTRUCTION-brand.webp",
    duo: {
      src: "assets/duo/index.html",
      outer: "assets/img/website/bMbC7LFy-INTERIOR-CONSTRUCTION-CONSTRUCTION-outer.webp",
      inner: "assets/img/website/93t5rDKV-INTERIOR-CONSTRUCTION-CONSTRUCTION-inner.webp",
      portrait: "assets/img/website/93t5rDKV-INTERIOR-CONSTRUCTION-CONSTRUCTION-inner.webp",
      seated: "assets/img/website/93t5rDKV-INTERIOR-CONSTRUCTION-CONSTRUCTION-inner.webp",
      standing: "assets/img/website/pvnzdPy6-INTERIOR-CONSTRUCTION-CONSTRUCTION-system.webp",
      durability: "assets/img/website/M51GNTfM-INTERIOR-CONSTRUCTION-CONSTRUCTION-brand.webp",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Thành Phát thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner công trình, giới thiệu công ty, công trình tiêu biểu và lý do chọn chúng tôi trong một màn hình.",
        portrait: "Cầm dọc như một cuốn album công trình: bố cục thu gọn như trên tablet, các hạng mục cuộn dọc dễ xem.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, ảnh công trình lớn và nút liên hệ ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem hình ảnh công trình ở góc nhìn thoải mái, như đang lật một cuốn album thi công.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu cam và xanh teal, kiểu chữ và logo Thành Phát nhìn rõ từ xa.",
        durability: "Cam và xanh teal từ logo Thành Phát được dùng nhất quán trên mọi màn hình, từ banner đến thẻ công trình và nút liên hệ."
      },
      figma:
        "https://www.figma.com/proto/ZX0LmPHwsxGcsIzIqoi2sr/xaydung_phamminhthu_1605124_t11_LT?node-id=6-1516&t=3OOKyVkxA1DQZEsI-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=6%3A1516",
      figmaImg: "assets/img/website/Pz4fLHHS-Open-in-Figma.webp"
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A turnkey home builder, and a website that must feel honest and reliable",
        text: "Thành Phát builds complete houses for families in Hồ Chí Minh City and Bình Dương. Building a home is a big decision, so the website had to show real building sites, explain why customers can trust the company and make asking for advice easy.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Building a home is a big investment, so the site must build trust before anything else" },
              { n: "02", t: "Customers want to see real building sites and finished houses, not only drawings" },
              { n: "03", t: "A turnkey service has many steps, so the benefits must be explained simply" },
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
          { type: "callout", text: "Biggest bottleneck: customers must see real building work and a short, clear introduction on the first screens." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",          d: "Search · social media · referral",            c: 2, r: 1 },
              { id: "b", t: "First screen",          d: "Logo · building site photo · contact button", c: 2, r: 2 },
              { id: "c", t: "Read the introduction", d: "Who we are · area · promise",                 c: 1, r: 3 },
              { id: "d", t: "Check the projects",    d: "Featured projects · why choose us",           c: 3, r: 3 },
              { id: "e", t: "Ask for advice",        d: "Call button · message",                       c: 2, r: 4, hl: true }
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
        title: "Warm orange with a teal accent, used the same way on every screen",
        text: "The identity grows from the house logo: a warm orange for energy and a friendly welcome, a teal accent for calm and reliability, and a white base so photos of building sites stay in focus. One clear type system keeps headings and project names easy to read.",
        blocks: [
          { type: "image", src: "assets/img/website/pvnzdPy6-INTERIOR-CONSTRUCTION-CONSTRUCTION-system.webp", alt: "Color and typography system of the Thành Phát website" },
          {
            type: "chips",
            items: [
              { v: "Orange for energy and a friendly welcome" },
              { v: "Teal for calm and reliability" },
              { v: "White base so site photos stand out" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "Make the first screens show the work, the story and how to get advice",
        text: "The layout is built in three steps: a banner with a real building site, a short company introduction, and featured projects with reasons to choose the company.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with a real building site",
            text: "A large photo of a house under construction, with the logo and a contact button, tells customers what the company does before they read a word.",
            chips: [
              { k: "Before", v: "Small photos in a list" },
              { k: "After", v: "Real building site photo on the first screen" },
              { k: "Result", v: "Trust built right away" }
            ],
            img: "assets/img/website/M51GNTfM-INTERIOR-CONSTRUCTION-CONSTRUCTION-brand.webp"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "A short company introduction",
            text: "An “About Thành Phát” section with a centered title and a short paragraph explains who the company is and what it promises.",
            chips: [
              { k: "Before", v: "A long, dense company text" },
              { k: "After", v: "A short introduction with a clear title" },
              { k: "Result", v: "Clear message, easier to trust" }
            ],
            img: "assets/img/website/bMbC7LFy-INTERIOR-CONSTRUCTION-CONSTRUCTION-outer.webp"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "Featured projects and reasons to choose us",
            text: "Featured projects are shown with photos, followed by icon blocks that explain why customers choose the company, and a news section that keeps the site fresh.",
            chips: [
              { k: "Before", v: "Projects and strengths mixed in one text" },
              { k: "After", v: "Photo projects and short icon blocks" },
              { k: "Result", v: "Easier to compare and decide" }
            ],
            img: "assets/img/website/93t5rDKV-INTERIOR-CONSTRUCTION-CONSTRUCTION-inner.webp"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for a home construction website",
        text: "From this project, the process goes from brand feeling to the customer’s action, and can be reused for the next construction and home-building websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Check on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "3", d: "Orange, teal and white, used on every screen" },
              { k: "Key actions", v: "2", d: "See the projects, then ask for advice" }
            ]
          },
          { type: "image", src: "assets/img/website/DP4L49c7-i-Phone-Duo-Mockup.webp", alt: "Final result of the Thành Phát website" }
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