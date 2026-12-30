// website design build 1
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-design-build-1",
  file: "website-design-build-1",
  name: "Nguyễn Lê Architecture - Design & Build Website",
  imgs: [
    "assets/img/website/DDfdGL8J-INTERIOR-CONSTRUCTION-design-buil-main.webp",
    "assets/img/website/DDcg7bkk-INTERIOR-CONSTRUCTION-design-buil-main1.webp"
  ],
  price: 0,
  color: "#c8794f",
  dots: ["#c8794f", "#1a1a1a"],
  isNew: 1,
  kind: "case",
  brand: "Nguyễn Lê Architecture",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Design & Build",

  detail: {
    popup: true,
    eyebrow: "CASE 35 · WEB DESIGN · DESIGN & BUILD",
    title: "Nguyễn Lê Architecture",
    lead: "A dark, refined website with copper details that presents architecture and interior building as lasting, high-end work.",
    desc: "Website design for Nguyễn Lê Architecture, a design and construction company. The dark identity with copper accents comes from the logo, backed by large photos of modern buildings, a story section that explains the company’s approach, and a simple way to ask for a consultation. Designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" }
    ],
    hero: "assets/img/website/jkpdKZ9K-INTERIOR-CONSTRUCTION-design-buil-brand.webp",
    duo: {
      src: "assets/duo/index.html",
      outer: "assets/img/website/LzGLTLv1-INTERIOR-CONSTRUCTION-design-buil-outer.webp",
      inner: "assets/img/website/v6bgWdSV-INTERIOR-CONSTRUCTION-design-buil-inner.webp",
      portrait: "assets/img/website/v6bgWdSV-INTERIOR-CONSTRUCTION-design-buil-inner.webp",
      seated: "assets/img/website/v6bgWdSV-INTERIOR-CONSTRUCTION-design-buil-inner.webp",
      standing: "assets/img/website/qY2W1mGX-INTERIOR-CONSTRUCTION-design-buil-system.webp",
      durability: "assets/img/website/jkpdKZ9K-INTERIOR-CONSTRUCTION-design-buil-brand.webp",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Nguyễn Lê Architecture thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner công trình, câu chuyện thương hiệu và các hạng mục thi công trong một màn hình.",
        portrait: "Cầm dọc như một cuốn portfolio kiến trúc: bố cục thu gọn như trên tablet, các công trình cuộn dọc dễ xem.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, ảnh công trình lớn và nút tư vấn ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem hình ảnh công trình ở góc nhìn thoải mái, như đang lật một cuốn album kiến trúc.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu đồng copper trên nền tối, kiểu chữ và logo nhìn rõ từ xa.",
        durability: "Màu đồng copper từ logo Nguyễn Lê Architecture được dùng nhất quán trên mọi màn hình, từ banner đến tiêu đề và nút tư vấn."
      },
      figma:
        "https://www.figma.com/proto/RKU3uLN1DSHYTFhQEBi0LK/Xaydung_nguyenlearchitechture?node-id=2009-1935&t=XR3lir0jIalmMnzR-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2009%3A1935&show-proto-sidebar=1",
      figmaImg: "assets/img/website/Pz4fLHHS-Open-in-Figma.webp"
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A design and build company, and a website that must feel refined and trustworthy",
        text: "Nguyễn Lê Architecture designs and builds houses and interiors. Customers invest a lot and want lasting quality, so the website had to show real buildings, tell the company’s story clearly and make asking for a consultation easy.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "A building is a big investment, so the site must build trust before anything else" },
              { n: "02", t: "Customers want to see finished buildings and the quality of the details" },
              { n: "03", t: "The company designs and builds, so both services must be explained simply" },
              { n: "04", t: "Visitors should be guided to one action: see the work and ask for a consultation" }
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
          { type: "callout", text: "Biggest bottleneck: customers must see a real building and the reasons to trust the company on the first screens." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",           d: "Search · social media · referral",       c: 2, r: 1 },
              { id: "b", t: "First screen",           d: "Logo · building photo · consult button", c: 2, r: 2 },
              { id: "c", t: "Read the story",         d: "Approach · values · experience",         c: 1, r: 3 },
              { id: "d", t: "Check the projects",     d: "Buildings · interiors · details",        c: 3, r: 3 },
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
        title: "Copper on a dark base, used the same way on every screen",
        text: "The identity grows from the logo: a warm copper for a premium, crafted feeling, a dark base for depth and focus, and soft peach tints for supporting areas. One clear type system keeps headings and project names easy to read.",
        blocks: [
          { type: "image", src: "assets/img/website/qY2W1mGX-INTERIOR-CONSTRUCTION-design-buil-system.webp", alt: "Color and typography system of the Nguyễn Lê Architecture website" },
          {
            type: "chips",
            items: [
              { v: "Copper for a premium, crafted feeling" },
              { v: "Dark base for depth and focus" },
              { v: "Soft peach tints for supporting areas" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "Make the first screens show the building, the story and how to get advice",
        text: "The layout is built in three steps: a banner with a real building, a story section that explains the approach, and a closing section that leads to contact.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with a real building",
            text: "A large photo of a modern black building at dusk, with the logo and a consult button, tells customers what the company builds before they read a word.",
            chips: [
              { k: "Before", v: "Small photos in a list" },
              { k: "After", v: "Real building photo on the first screen" },
              { k: "Result", v: "Trust built right away" }
            ],
            img: "assets/img/website/jkpdKZ9K-INTERIOR-CONSTRUCTION-design-buil-brand.webp"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "A story section that explains the approach",
            text: "A “Story of the company” block with a short quote and a clear paragraph explains the company’s values in a confident, calm voice.",
            chips: [
              { k: "Before", v: "A long, dense company profile" },
              { k: "After", v: "A short quote and a clear paragraph" },
              { k: "Result", v: "Clear message, easier to trust" }
            ],
            img: "assets/img/website/v6bgWdSV-INTERIOR-CONSTRUCTION-design-buil-inner.webp"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "A closing section that leads to contact",
            text: "A dark section with large type and a visible button ends the page and gives customers one clear next step.",
            chips: [
              { k: "Before", v: "Contact details hidden at the bottom" },
              { k: "After", v: "A clear closing section with a button" },
              { k: "Result", v: "More consultations, less searching" }
            ],
            img: "assets/img/website/LzGLTLv1-INTERIOR-CONSTRUCTION-design-buil-outer.webp"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for an architecture website",
        text: "From this project, the process goes from brand feeling to the customer’s action, and can be reused for the next architecture and construction websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Check on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "3", d: "Copper, dark and peach tints, used on every screen" },
              { k: "Key actions", v: "2", d: "See the work, then ask for a consultation" }
            ]
          },
          { type: "image", src: "assets/img/website/DDcg7bkk-INTERIOR-CONSTRUCTION-design-buil-main1.webp", alt: "Final result of the Nguyễn Lê Architecture website" }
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