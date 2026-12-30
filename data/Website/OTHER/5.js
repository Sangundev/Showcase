// website other 5
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-other-5",
  file: "website-other-5",
  name: "Đồng Tiền Window - Aluminum & Glass Website",
  imgs: [
    "assets/img/website/zVkYVCFT-Other-fields-glass-main.webp",
    "assets/img/website/BVhFT4dM-Other-fields-glass-main1.webp"
  ],
  price: 0,
  color: "#2f7bea",
  dots: ["#2f7bea", "#e8566b"],
  isNew: 1,
  kind: "case",
  brand: "Đồng Tiền Window",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Other fields",

  detail: {
    popup: true,
    eyebrow: "CASE 28 · WEB DESIGN · OTHER FIELDS",
    title: "Đồng Tiền Window",
    lead: "A clean, bright website that makes aluminum and glass work look precise, modern and easy to order.",
    desc: "Website design for Đồng Tiền Window, an aluminum and glass workshop. A blue brand identity taken from the ĐT logo, large project photos of glass partitions and stairs, clear service cards, and a simple way to call the workshop for a quote, designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" },
      { k: "Tool", v: "Figma" },
      { k: "Platform", v: "Website · Mobile-first" }
    ],
    hero: "assets/img/website/spdcbN9n-Other-fields-glass-brand.webp",
    duo: {
      src: "assets/duo/index.html",
      outer: "assets/img/website/YnXHjxJ-Other-fields-glass-outer.webp",
      inner: "assets/img/website/7tKHDz2g-Other-fields-glass-inner.webp",
      portrait: "assets/img/website/7tKHDz2g-Other-fields-glass-inner.webp",
      seated: "assets/img/website/7tKHDz2g-Other-fields-glass-inner.webp",
      standing: "assets/img/website/twW21GbS-Other-fields-glass-system.webp",
      durability: "assets/img/website/spdcbN9n-Other-fields-glass-brand.webp",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Đồng Tiền Window thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner công trình kính, các dịch vụ chính và hạng mục thi công trong một màn hình.",
        portrait: "Cầm dọc như một cuốn album công trình: bố cục thu gọn như trên tablet, các hạng mục thi công cuộn dọc dễ xem.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, thẻ dịch vụ lớn và nút gọi báo giá ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem hình ảnh công trình kính ở góc nhìn thoải mái, như đang xem một bộ mẫu thi công.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu xanh dương, kiểu chữ và logo ĐT nhìn rõ từ xa.",
        durability: "Xanh dương từ logo Đồng Tiền được dùng nhất quán trên mọi màn hình, từ banner đến thẻ dịch vụ và nút gọi báo giá."
      },
      figma:
        "https://www.figma.com/proto/EhrtBvmueKt6s1nwTBI12K/nhomkinh_dongvangiang?node-id=2311-2150&t=idAIfqhfdZVFGGDA-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2311%3A2150",
      figmaImg: "assets/img/website/Pz4fLHHS-Open-in-Figma.webp",
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "An aluminum and glass workshop, and a website that must show clean, precise work",
        text: "Đồng Tiền Window installs glass partitions, shower rooms, glass stairs and aluminum doors. The website had to show real projects clearly, explain each service simply and make requesting a quote easy.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Glass work looks similar in photos, so every project needs a clear name and category" },
              { n: "02", t: "Customers want proof that the workshop can do neat, safe installation" },
              { n: "03", t: "Prices depend on size, so the site must lead visitors to request a quote" },
              { n: "04", t: "Visitors should be guided to one action: pick a service and call the workshop" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Analysis",
        title: "Mapping the customer's journey to find where people drop off",
        text: "Looking at the path from landing on the page to requesting a quote, there are a few points where customers tend to stop.",
        blocks: [
          { type: "callout", text: "Biggest bottleneck: customers must see real projects and a phone number to call on the first screens." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",        d: "Search · social media · referral",    c: 2, r: 1 },
              { id: "b", t: "First screen",        d: "Logo · project photo · hotline",      c: 2, r: 2 },
              { id: "c", t: "Browse the services", d: "Partitions · stairs · shower rooms",  c: 1, r: 3 },
              { id: "d", t: "Check the projects",  d: "Photos · locations · details",        c: 3, r: 3 },
              { id: "e", t: "Call for a quote",    d: "Call button · message",               c: 2, r: 4, hl: true }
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
        title: "Clear blue with a soft pink accent, applied consistently on every screen",
        text: "The identity grows from the ĐT logo: confident blue for trust and clean glass, a soft pink accent for friendly highlights, and a white base that keeps photos of glass and light in focus. A single type system keeps service names and numbers easy to read.",
        blocks: [
          { type: "image", src: "assets/img/website/twW21GbS-Other-fields-glass-system.webp", alt: "Color and typography system" },
          {
            type: "chips",
            items: [
              { v: "Blue for trust and clean glass" },
              { v: "Soft pink for friendly highlights" },
              { v: "White base so project photos stand out" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "The first screens show real projects, the services and a number to call",
        text: "The layout is built in three steps: a banner with a real glass project, a service grid with clear photos, and a project gallery with a visible phone number.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with a real glass project",
            text: "A large photo of a glass partition in a bright office, with the logo and a call button, tells customers what the workshop builds before they read a word.",
            chips: [
              { k: "Before", v: "Small photos in a list" },
              { k: "After", v: "Real project photo on the first screen" },
              { k: "Result", v: "Trust built right away" }
            ],
            img: "assets/img/website/spdcbN9n-Other-fields-glass-brand.webp"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "A service grid with clear photos",
            text: "Partitions, shower rooms, glass stairs and doors each get a card with a photo and a short title, so customers choose the service they need.",
            chips: [
              { k: "Before", v: "A text-only service list" },
              { k: "After", v: "One photo card per service" },
              { k: "Result", v: "Faster to find the right service" }
            ],
            img: "assets/img/website/7tKHDz2g-Other-fields-glass-inner.webp"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "A project gallery with a visible phone number",
            text: "Each project card shows a photo, a short name and a phone number, so a customer who likes a result can call right away.",
            chips: [
              { k: "Before", v: "Phone number hidden at the bottom" },
              { k: "After", v: "Number on every project card" },
              { k: "Result", v: "More calls, less searching" }
            ],
            img: "assets/img/website/YnXHjxJ-Other-fields-glass-outer.webp"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for a construction service website",
        text: "The process moves from brand feeling to the customer's action, and can be reused for future construction and installation websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Test on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "3", d: "Blue, soft pink and white, used on every screen" },
              { k: "Key actions", v: "2", d: "Pick a service, then call for a quote" }
            ]
          },
          { type: "image", src: "assets/img/website/BVhFT4dM-Other-fields-glass-main1.webp", alt: "Final result" }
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