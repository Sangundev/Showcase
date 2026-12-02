// website education 1
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-education-1",
  file: "website-education-1",
  name: "Happy Flower - Preschool Website",
  imgs: [
    "https://i.ibb.co/7dDMrhTN/EDUCATION-Preschool-main.png",
    "https://i.ibb.co/0jNk20Z7/EDUCATION-Preschool-main1.png"
  ],
  price: 0,
  color: "#f58634",
  dots: ["#f58634"],
  isNew: 1,
  kind: "case",
  brand: "Happy Flower",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Education",

  detail: {
    popup: true,
    eyebrow: "CASE 05 · WEB DESIGN · EDUCATION",
    title: "Happy Flower",
    lead: "A cheerful kindergarten website that helps parents feel the warmth of the school before they visit.",
    desc: "Website design for Happy Flower Kindergarten: playful brand identity, school news and events, and a clear path to register for Open Day, designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" },
    ],
    hero: "https://i.ibb.co/gF6m6YBg/EDUCATION-Preschool-brand.png",
    duo: {
      src: "assets/duo/index.html",
      outer: "https://i.ibb.co/4nvY4ryF/EDUCATION-Preschool-outer.png",
      inner: "https://i.ibb.co/rR6Nqtws/EDUCATION-Skills-training-inner.png",
      portrait: "https://i.ibb.co/rR6Nqtws/EDUCATION-Skills-training-inner.png",
      seated: "https://i.ibb.co/rR6Nqtws/EDUCATION-Skills-training-inner.png",
      standing: "https://i.ibb.co/8gXsCjjY/EDUCATION-Preschool-system.png",
      durability: "https://i.ibb.co/gF6m6YBg/EDUCATION-Preschool-brand.png",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Happy Flower thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner Open Day, tin tức và sự kiện của trường trong một màn hình.",
        portrait: "Cầm dọc như một cuốn sổ liên lạc: bố cục thu gọn như trên tablet, tin tức và hoạt động của bé cuộn dọc dễ đọc.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, tiêu đề lớn, nút đăng ký ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để phụ huynh đọc tin tức và xem hình ảnh hoạt động của bé ở góc nhìn thoải mái.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu cam, hồng, xanh lá và kiểu chữ nhìn rõ từ xa.",
        durability: "Cam, hồng và xanh lá lấy từ logo bông hoa được dùng nhất quán trên mọi màn hình, từ banner Open Day đến khối tin tức."
      },
      figma:
        "https://www.figma.com/proto/TODO",
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A kindergarten full of joyful moments, and a website that must earn parents' trust",
        text: "Happy Flower Kindergarten needed a website that shows the school's friendly atmosphere, shares news and events, and invites parents to join Open Day.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "The lively, caring feel of the classroom is hard to show on a screen" },
              { n: "02", t: "Parents need to see activities and news without reading long text" },
              { n: "03", t: "A new school must quickly build trust with parents who do not know it yet" },
              { n: "04", t: "Visitors should be guided to one action: register for Open Day" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Analysis",
        title: "From the parent's journey, find where people may leave",
        text: "Looking at the path from landing on the page to registering for a visit, there are a few points where parents tend to stop.",
        blocks: [
          { type: "callout", text: "Biggest bottleneck: parents must see the school's atmosphere, the Open Day event and how to register on the first screen." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",       d: "Search · social media · referral", c: 2, r: 1 },
              { id: "b", t: "First screen",       d: "Banner · Open Day · logo",         c: 2, r: 2 },
              { id: "c", t: "Read news & events", d: "Activities · photos · updates",    c: 1, r: 3 },
              { id: "d", t: "Learn about school", d: "Programs · teachers · address",    c: 3, r: 3 },
              { id: "e", t: "Register or call",   d: "Open Day form · hotline",          c: 2, r: 4, hl: true }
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
        title: "Orange, pink and green from the flower logo, used the same way on every screen",
        text: "The identity grows from the Happy Flower logo: warm orange for energy, bright pink for fun and fresh green for growth. One friendly type system keeps headings and news text easy for parents to read.",
        blocks: [
          { type: "image", src: "https://i.ibb.co/8gXsCjjY/EDUCATION-Preschool-system.png", alt: "Color and typography system" },
          {
            type: "chips",
            items: [
              { v: "Orange and pink for joy and warmth" },
              { v: "Green for growth and care" },
              { v: "Rounded, friendly text that is easy to read" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "Make the first screen show the school's mood, the event and the next step",
        text: "The layout is built in three steps: a banner that announces Open Day, a news block with real photos of the children, and a short intro that tells the story of the school.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with Open Day and a rainbow mood",
            text: "A bright rainbow banner with a photo of happy children and a clear Open Day label tells parents what is happening before they read a word.",
            chips: [
              { k: "Before", v: "Event info buried in the page" },
              { k: "After", v: "Open Day banner on the first screen" },
              { k: "Result", v: "Easier to notice and register" }
            ],
            img: "https://i.ibb.co/0jNk20Z7/EDUCATION-Preschool-main1.png"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "News and events with real photos",
            text: "School news and activities are shown as photo cards with short titles, so parents can scan what the children are doing without long text.",
            chips: [
              { k: "Before", v: "Text-only news list" },
              { k: "After", v: "Photo cards with short titles" },
              { k: "Result", v: "More lively, easier to scan" }
            ],
            img: "https://i.ibb.co/rR6Nqtws/EDUCATION-Skills-training-inner.png"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "A real classroom moment that builds trust",
            text: "A genuine photo of children in class makes the school feel real and caring, which helps new parents feel safe before they visit.",
            chips: [
              { k: "Before", v: "Generic stock images" },
              { k: "After", v: "Real photos of the children" },
              { k: "Result", v: "More trust for new parents" }
            ],
            img: "https://i.ibb.co/7dDMrhTN/EDUCATION-Preschool-main.png"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for a kindergarten website",
        text: "From this project, the process goes from brand feeling to the parent's action, and can be reused for the next education websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Check on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "3", d: "Orange, pink and green from the logo, used on every screen" },
              { k: "Key actions", v: "2", d: "Register for Open Day, or call the school" }
            ]
          },
          { type: "image", src: "https://i.ibb.co/0jNk20Z7/EDUCATION-Preschool-main1.png", alt: "Final result" }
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